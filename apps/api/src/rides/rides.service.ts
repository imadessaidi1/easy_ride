import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { DispatchService } from '../dispatch/dispatch.service';
import { RedisService } from '../common/redis.service';

@Injectable()
export class RidesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly dispatch: DispatchService,
    private readonly redis: RedisService
  ) {}

  async requestRide(customerId: string, payload: { idempotencyKey: string; serviceType: string; pickup: any; dropoff: any }) {
    const existing = await this.prisma.rideRequest.findFirst({
      where: { customerId, idempotencyKey: payload.idempotencyKey }
    });
    if (existing) return existing;

    const request = await this.prisma.rideRequest.create({
      data: {
        customerId,
        status: 'SEARCHING',
        pickupLabel: payload.pickup.label,
        pickupLat: payload.pickup.coordinates.lat,
        pickupLng: payload.pickup.coordinates.lng,
        dropoffLabel: payload.dropoff.label,
        dropoffLat: payload.dropoff.coordinates.lat,
        dropoffLng: payload.dropoff.coordinates.lng,
        serviceType: payload.serviceType,
        idempotencyKey: payload.idempotencyKey
      }
    });

    await this.dispatch.enqueueDispatch(request.id);
    return request;
  }

  async setDriverOnline(driverId: string, serviceType: string, location: { lat: number; lng: number }) {
    const driver = await this.prisma.driverProfile.findFirst({ where: { userId: driverId } });
    if (!driver) {
      throw new BadRequestException('Driver profile missing');
    }
    if (!['TRIAL', 'ACTIVE'].includes(driver.subscriptionStatus)) {
      throw new BadRequestException('Subscription inactive');
    }

    await this.prisma.driverProfile.update({ where: { id: driver.id }, data: { online: true } });
    const geoKey = `geo:drivers:${serviceType}`;
    await this.redis.client.geoadd(geoKey, location.lng, location.lat, driverId);
    return { status: 'ONLINE' };
  }

  async setDriverOffline(driverId: string, serviceType: string) {
    const driver = await this.prisma.driverProfile.findFirst({ where: { userId: driverId } });
    if (driver) {
      await this.prisma.driverProfile.update({ where: { id: driver.id }, data: { online: false } });
    }
    const geoKey = `geo:drivers:${serviceType}`;
    await this.redis.client.zrem(geoKey, driverId);
    return { status: 'OFFLINE' };
  }

  listRides() {
    return this.prisma.ride.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50
    });
  }
}
