import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { PricingService } from '../pricing/pricing.service';

@Injectable()
export class DriversService {
  constructor(private readonly prisma: PrismaService, private readonly pricing: PricingService) {}

  async upsertRateProfile(driverId: string, payload: any) {
    this.pricing.validateRateProfile(payload);
    const driverProfile = await this.prisma.driverProfile.findFirst({ where: { userId: driverId } });
    if (!driverProfile) {
      return this.prisma.driverProfile.create({
        data: {
          userId: driverId,
          rateProfiles: {
            create: {
              serviceType: payload.serviceType,
              baseFare: payload.baseFare,
              perKm: payload.perKm,
              perMin: payload.perMin,
              minimumFare: payload.minimumFare,
              cancellationFee: payload.cancellationFee,
              graceWaitMinutes: payload.graceWaitMinutes,
              waitingPerMinAfterGrace: payload.waitingPerMinAfterGrace,
              active: payload.active
            }
          }
        }
      });
    }

    return this.prisma.driverRateProfile.upsert({
      where: {
        id: payload.id || ''
      },
      update: {
        baseFare: payload.baseFare,
        perKm: payload.perKm,
        perMin: payload.perMin,
        minimumFare: payload.minimumFare,
        cancellationFee: payload.cancellationFee,
        graceWaitMinutes: payload.graceWaitMinutes,
        waitingPerMinAfterGrace: payload.waitingPerMinAfterGrace,
        active: payload.active
      },
      create: {
        driverId: driverProfile.id,
        serviceType: payload.serviceType,
        baseFare: payload.baseFare,
        perKm: payload.perKm,
        perMin: payload.perMin,
        minimumFare: payload.minimumFare,
        cancellationFee: payload.cancellationFee,
        graceWaitMinutes: payload.graceWaitMinutes,
        waitingPerMinAfterGrace: payload.waitingPerMinAfterGrace,
        active: payload.active
      }
    });
  }

  async setSubscriptionStatus(driverId: string, status: string) {
    return this.prisma.driverProfile.updateMany({
      where: { userId: driverId },
      data: { subscriptionStatus: status as any }
    });
  }
}
