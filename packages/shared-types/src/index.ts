export type UserRole = 'CUSTOMER' | 'DRIVER' | 'ADMIN';
export type ServiceType = 'ECO' | 'STANDARD' | 'PREMIUM';
export type RideStatus =
  | 'SEARCHING'
  | 'NO_DRIVER_FOUND'
  | 'MATCHED'
  | 'DRIVER_ARRIVED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELED';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface LocationPoint {
  label?: string;
  coordinates: Coordinates;
}

export interface DriverRateProfile {
  id: string;
  driverId: string;
  serviceType: ServiceType;
  baseFare: number;
  perKm: number;
  perMin: number;
  minimumFare: number;
  cancellationFee: number;
  graceWaitMinutes: number;
  waitingPerMinAfterGrace: number;
  active: boolean;
}

export interface RideRequest {
  id: string;
  customerId: string;
  status: RideStatus;
  pickup: LocationPoint;
  dropoff: LocationPoint;
  serviceType: ServiceType;
  idempotencyKey: string;
}

export interface Ride {
  id: string;
  requestId: string;
  driverId: string;
  customerId: string;
  status: RideStatus;
  price: number;
}

export interface OfferPayload {
  requestId: string;
  quotedPrice: number;
  pickup: LocationPoint;
  dropoff: LocationPoint;
  expiresAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthStartRequest {
  channel: 'email' | 'phone';
  destination: string;
  roleHint?: UserRole;
}

export interface AuthVerifyRequest extends AuthStartRequest {
  code: string;
  deviceId: string;
}

export interface AuthRefreshRequest {
  refreshToken: string;
}

export interface PricingQuote {
  price: number;
  distanceKm: number;
  durationMin: number;
}
