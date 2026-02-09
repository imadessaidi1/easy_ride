import { Body, Controller, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../common/roles.decorator';
import { RolesGuard } from '../common/roles.guard';
import { DriversService } from './drivers.service';
import { Request } from 'express';

@Controller('drivers')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class DriversController {
  constructor(private readonly driversService: DriversService) {}

  @Post('rates')
  @Roles('DRIVER')
  upsertRate(@Req() req: Request, @Body() body: any) {
    return this.driversService.upsertRateProfile((req as any).user.userId, body);
  }

  @Patch(':driverId/subscription')
  @Roles('ADMIN')
  setSubscription(@Param('driverId') driverId: string, @Body() body: { status: string }) {
    return this.driversService.setSubscriptionStatus(driverId, body.status);
  }
}
