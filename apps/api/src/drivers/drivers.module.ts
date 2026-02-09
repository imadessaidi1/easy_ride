import { Module } from '@nestjs/common';
import { DriversController } from './drivers.controller';
import { DriversService } from './drivers.service';
import { PricingModule } from '../pricing/pricing.module';
import { RolesGuard } from '../common/roles.guard';

@Module({
  imports: [PricingModule],
  controllers: [DriversController],
  providers: [DriversService, RolesGuard]
})
export class DriversModule {}
