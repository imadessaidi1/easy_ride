CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TYPE "UserRole" AS ENUM ('CUSTOMER', 'DRIVER', 'ADMIN');
CREATE TYPE "UserStatus" AS ENUM ('ACTIVE', 'SUSPENDED');
CREATE TYPE "RideStatus" AS ENUM ('SEARCHING', 'NO_DRIVER_FOUND', 'MATCHED', 'DRIVER_ARRIVED', 'IN_PROGRESS', 'COMPLETED', 'CANCELED');
CREATE TYPE "SubscriptionStatus" AS ENUM ('TRIAL', 'ACTIVE', 'PAST_DUE', 'CANCELED');
CREATE TYPE "OfferStatus" AS ENUM ('PENDING', 'ACCEPTED', 'REJECTED', 'EXPIRED');

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  role "UserRole" NOT NULL,
  email text UNIQUE,
  phone text UNIQUE,
  email_verified boolean NOT NULL DEFAULT false,
  phone_verified boolean NOT NULL DEFAULT false,
  status "UserStatus" NOT NULL DEFAULT 'ACTIVE',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE customer_profiles (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE driver_profiles (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  online boolean NOT NULL DEFAULT false,
  rating double precision NOT NULL DEFAULT 5.0,
  acceptance_rate double precision NOT NULL DEFAULT 1.0,
  stripe_connect_account_id text,
  subscription_status "SubscriptionStatus" NOT NULL DEFAULT 'TRIAL',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE driver_rate_profiles (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  driver_id uuid REFERENCES driver_profiles(id) ON DELETE CASCADE,
  service_type text NOT NULL,
  base_fare double precision NOT NULL,
  per_km double precision NOT NULL,
  per_min double precision NOT NULL,
  minimum_fare double precision NOT NULL,
  cancellation_fee double precision NOT NULL,
  grace_wait_minutes integer NOT NULL,
  waiting_per_min_after_grace double precision NOT NULL,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE otp_challenges (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  channel text NOT NULL,
  destination text NOT NULL,
  code text NOT NULL,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  user_id uuid REFERENCES users(id)
);

CREATE TABLE sessions (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  refresh_token text NOT NULL,
  device_id text NOT NULL,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE ride_requests (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id uuid REFERENCES users(id) ON DELETE CASCADE,
  status "RideStatus" NOT NULL,
  pickup_label text,
  pickup_lat double precision NOT NULL,
  pickup_lng double precision NOT NULL,
  dropoff_label text,
  dropoff_lat double precision NOT NULL,
  dropoff_lng double precision NOT NULL,
  service_type text NOT NULL,
  idempotency_key text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX ride_requests_idempotency ON ride_requests(customer_id, idempotency_key);
CREATE INDEX ride_requests_status ON ride_requests(status);
CREATE INDEX ride_requests_created_at ON ride_requests(created_at);

CREATE TABLE rides (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  request_id uuid REFERENCES ride_requests(id) ON DELETE CASCADE,
  driver_id uuid REFERENCES users(id) ON DELETE CASCADE,
  customer_id uuid REFERENCES users(id) ON DELETE CASCADE,
  status "RideStatus" NOT NULL,
  price double precision NOT NULL,
  payment_status text NOT NULL DEFAULT 'PENDING',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX rides_status ON rides(status);
CREATE INDEX rides_created_at ON rides(created_at);

CREATE TABLE dispatch_offers (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  request_id uuid REFERENCES ride_requests(id) ON DELETE CASCADE,
  driver_id uuid NOT NULL,
  status "OfferStatus" NOT NULL,
  quoted_price double precision NOT NULL,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX dispatch_offers_status ON dispatch_offers(status);

CREATE TABLE events (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  type text NOT NULL,
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX events_created_at ON events(created_at);
