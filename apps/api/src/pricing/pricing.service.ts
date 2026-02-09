import { Injectable, BadRequestException } from '@nestjs/common';
import type { PricingQuote } from '@easy-ride/shared-types';

const MIN_MAX_BOUNDS = {
  baseFare: { min: 1, max: 50 },
  perKm: { min: 0.2, max: 10 },
  perMin: { min: 0.1, max: 5 },
  minimumFare: { min: 2, max: 100 }
};

@Injectable()
export class PricingService {
  validateRateProfile(rate: { baseFare: number; perKm: number; perMin: number; minimumFare: number }) {
    const errors: string[] = [];
    (Object.keys(MIN_MAX_BOUNDS) as Array<keyof typeof MIN_MAX_BOUNDS>).forEach((key) => {
      const value = rate[key];
      const bounds = MIN_MAX_BOUNDS[key];
      if (value < bounds.min || value > bounds.max) {
        errors.push(`${key} out of bounds`);
      }
    });
    if (errors.length) {
      throw new BadRequestException(errors.join(', '));
    }
  }

  quote(rate: { baseFare: number; perKm: number; perMin: number; minimumFare: number }, distanceKm: number, durationMin: number): PricingQuote {
    this.validateRateProfile(rate);
    const price = Math.max(
      rate.baseFare + distanceKm * rate.perKm + durationMin * rate.perMin,
      rate.minimumFare
    );
    return {
      price: Math.round(price * 100) / 100,
      distanceKm,
      durationMin
    };
  }
}
