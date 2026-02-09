import { Module } from '@nestjs/common';
import { RidesService } from './rides.service';
import { RidesController } from './rides.controller';
import { RolesGuard } from '../common/roles.guard';
import { DispatchModule } from '../dispatch/dispatch.module';

@Module({
  imports: [DispatchModule],
  controllers: [RidesController],
  providers: [RidesService, RolesGuard]
})
export class RidesModule {}
