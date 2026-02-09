import { Injectable, Logger, Inject, forwardRef } from '@nestjs/common';
import { Queue } from 'bullmq';
import { RedisService } from '../common/redis.service';
import { PrismaService } from '../common/prisma.service';
import { WebsocketGateway } from '../websocket/websocket.gateway';
import { PricingService } from '../pricing/pricing.service';

const DISPATCH_QUEUE = 'dispatch';

@Injectable()
export class DispatchService {
  private readonly logger = new Logger(DispatchService.name);
  private readonly queue: Queue;

  constructor(
    private readonly redis: RedisService,
    private readonly prisma: PrismaService,
    @Inject(forwardRef(() => WebsocketGateway))
    private readonly websocket: WebsocketGateway,
    private readonly pricing: PricingService
  ) {
    this.queue = new Queue(DISPATCH_QUEUE, { connection: this.redis.client });
  }

  async enqueueDispatch(requestId: string) {
    await this.queue.add('dispatchRideRequest', { requestId });
  }

  async dispatchRideRequest(requestId: string) {
    const request = await this.prisma.rideRequest.findUnique({ where: { id: requestId } });
    if (!request) return;

    const serviceType = request.serviceType;
    const geoKey = `geo:drivers:${serviceType}`;
    const drivers = (await this.redis.client.georadius(geoKey, request.pickupLng, request.pickupLat, 5, 'km')) as string[];

    for (const driverId of drivers) {
      const lock = await this.acquireRideRequestLock(requestId, driverId);
      if (!lock) {
        this.logger.warn(`Ride request ${requestId} already locked`);
        return;
      }

      const driverProfile = await this.prisma.driverProfile.findFirst({ where: { userId: driverId } });
      const rateProfile = await this.prisma.driverRateProfile.findFirst({
        where: { driverId: driverProfile?.id || '', serviceType, active: true }
      });

      if (!rateProfile) continue;

      const quote = this.pricing.quote(
        {
          baseFare: rateProfile.baseFare,
          perKm: rateProfile.perKm,
          perMin: rateProfile.perMin,
          minimumFare: rateProfile.minimumFare
        },
        5,
        12
      );

      const expiresAt = new Date(Date.now() + 12_000);

      await this.prisma.dispatchOffer.create({
        data: {
          requestId,
          driverId,
          status: 'PENDING',
          quotedPrice: quote.price,
          expiresAt
        }
      });

      this.websocket.emitToRoom(`driver:${driverId}`, 'offer.new', {
        requestId,
        quotedPrice: quote.price,
        pickup: {
          label: request.pickupLabel,
          coordinates: { lat: request.pickupLat, lng: request.pickupLng }
        },
        dropoff: {
          label: request.dropoffLabel,
          coordinates: { lat: request.dropoffLat, lng: request.dropoffLng }
        },
        expiresAt: expiresAt.toISOString()
      });

      return;
    }

    await this.prisma.rideRequest.update({
      where: { id: requestId },
      data: { status: 'NO_DRIVER_FOUND' }
    });
  }

  async handleOfferResponse(driverId: string, requestId: string, response: 'ACCEPT' | 'REJECT') {
    const offer = await this.prisma.dispatchOffer.findFirst({
      where: { requestId, driverId, status: 'PENDING' }
    });
    if (!offer) return;

    if (response === 'ACCEPT') {
      const ride = await this.prisma.$transaction(async (tx) => {
        await tx.dispatchOffer.update({ where: { id: offer.id }, data: { status: 'ACCEPTED' } });
        const request = await tx.rideRequest.update({ where: { id: requestId }, data: { status: 'MATCHED' } });
        return tx.ride.create({
          data: {
            requestId,
            driverId,
            customerId: request.customerId,
            status: 'MATCHED',
            price: offer.quotedPrice
          }
        });
      });
      this.websocket.emitToRoom(`customer:${ride.customerId}`, 'ride.statusChanged', {
        rideId: ride.id,
        status: 'MATCHED'
      });
      return;
    }

    await this.prisma.dispatchOffer.update({ where: { id: offer.id }, data: { status: 'REJECTED' } });
    await this.dispatchRideRequest(requestId);
  }

  async acquireRideRequestLock(requestId: string, driverId: string) {
    const lockKey = `lock:ride_request:${requestId}`;
    return this.redis.client.set(lockKey, driverId, 'NX', 'EX', 30);
  }
}
