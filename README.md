# Easy Ride Monorepo

Plateforme VTC “0% commission / abonnement chauffeur” en monorepo Turborepo.

## Stack
- **Mobile**: React Native Expo + TypeScript + React Navigation + Zustand + TanStack Query
- **Web**: Next.js + Tailwind
- **API**: NestJS + Socket.IO + BullMQ + Prisma (Postgres) + Redis + Stripe

## Arborescence
```
apps/
  api/        # NestJS API + worker
  web/        # Next.js
  mobile/     # Expo
packages/
  shared-types/
  shared-validation/
  api-client/
infra/
  nginx/
```

## Démarrage local (sans Docker)
```bash
pnpm install
pnpm --filter @easy-ride/api build
```

Configurer `.env` à partir de `.env.example`.

### Migrations Prisma
```bash
cd apps/api
pnpm prisma generate
pnpm prisma migrate dev
```

## Docker (local/prod)
```bash
docker compose up --build
```
- API: `http://localhost/api/health`
- Swagger: `http://localhost/api/docs`
- Web: `http://localhost/`

## NGINX reverse proxy
- `/api/` -> API
- `/socket.io/` -> API (Upgrade/Connection)
- `/` -> Web

## Auth OTP + JWT
Endpoints:
- `POST /auth/start`
- `POST /auth/verify`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /auth/me`

## Dispatch (BullMQ + Redis)
- Queue `dispatch`
- Job `dispatchRideRequest`
- Lock Redis `lock:ride_request:{id}`

## Stripe
- PaymentIntent en **manual capture** (authorize au match, capture au completion)
- Webhook: `/payments/webhook`

## Remarques
- Le refresh token web est retourné aussi en cookie httpOnly (voir `auth/verify`).
- Connect Stripe est prévu via `driver_profiles.stripe_connect_account_id`.

