import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Worker } from 'bullmq';
import { RedisService } from './common/redis.service';
import { DispatchService } from './dispatch/dispatch.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const redis = app.get(RedisService);
  const dispatch = app.get(DispatchService);

  new Worker(
    'dispatch',
    async (job) => {
      if (job.name === 'dispatchRideRequest') {
        await dispatch.dispatchRideRequest(job.data.requestId);
      }
    },
    { connection: redis.client }
  );
}

bootstrap();
