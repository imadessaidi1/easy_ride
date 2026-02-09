import { z } from 'zod';

export const coordinatesSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180)
});

export const locationPointSchema = z.object({
  label: z.string().optional(),
  coordinates: coordinatesSchema
});

export const authStartSchema = z.object({
  channel: z.enum(['email', 'phone']),
  destination: z.string().min(3),
  roleHint: z.enum(['CUSTOMER', 'DRIVER', 'ADMIN']).optional()
});

export const authVerifySchema = authStartSchema.extend({
  code: z.string().min(4),
  deviceId: z.string().min(3)
});

export const rideRequestSchema = z.object({
  idempotencyKey: z.string().min(8),
  serviceType: z.enum(['ECO', 'STANDARD', 'PREMIUM']),
  pickup: locationPointSchema,
  dropoff: locationPointSchema
});

export const driverRateProfileSchema = z.object({
  serviceType: z.enum(['ECO', 'STANDARD', 'PREMIUM']),
  baseFare: z.number().min(0),
  perKm: z.number().min(0),
  perMin: z.number().min(0),
  minimumFare: z.number().min(0),
  cancellationFee: z.number().min(0),
  graceWaitMinutes: z.number().min(0),
  waitingPerMinAfterGrace: z.number().min(0),
  active: z.boolean()
});
