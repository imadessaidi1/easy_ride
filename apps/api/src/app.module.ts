import { Module, MiddlewareConsumer } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { RidesModule } from './rides/rides.module';
import { DispatchModule } from './dispatch/dispatch.module';
import { PaymentsModule } from './payments/payments.module';
import { HealthModule } from './health/health.module';
import { PrismaModule } from './common/prisma.module';
import { RedisModule } from './common/redis.module';
import { WebsocketModule } from './websocket/websocket.module';
import { PricingModule } from './pricing/pricing.module';
import { DriversModule } from './drivers/drivers.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    RedisModule,
    AuthModule,
    UsersModule,
    RidesModule,
    DispatchModule,
    PaymentsModule,
    HealthModule,
    WebsocketModule,
    PricingModule,
    DriversModule
  ]
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply();
  }
}
