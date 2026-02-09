# Easy Ride Monorepo

Plateforme VTC “0% commission / abonnement chauffeur” en monorepo Turborepo.

## Stack
- **Mobile**: React Native Expo + TypeScript + React Navigation + Zustand + TanStack Query
- **Web**: Next.js + Tailwind + i18next
- **API**: NestJS + Socket.IO + BullMQ + Prisma (Postgres) + Redis + Stripe
- **i18n**: i18next + react-i18next + ressources partagées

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

## Internationalisation (i18n)
Les traductions sont partagées via `packages/i18n` et utilisées côté **web** et **mobile**.

### Structure des traductions
```
packages/i18n/locales/
  fr/common.json
  en/common.json
  fr/auth.json
  en/auth.json
  fr/ride.json
  en/ride.json
  fr/driver.json
  en/driver.json
```

### Ajouter une langue
1. Ajouter le code langue dans `packages/i18n/src/resources.ts`.
2. Créer les fichiers JSON correspondants dans `packages/i18n/locales/<lang>/`.
3. Relancer les apps web/mobile.

### Détection & persistance
- **Web** : cookie `lang` prioritaire, sinon route `/fr` ou `/en`, sinon navigateur.
- **Mobile** : AsyncStorage prioritaire, sinon `expo-localization`.

### Formatage locale
Utilisez `formatDate`, `formatNumber`, `formatCurrency` depuis `@easy-ride/i18n` pour garantir
le formatage selon la locale courante.
