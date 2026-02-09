import { Body, Controller, Post, UseGuards, Req, Get } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../common/roles.decorator';
import { RolesGuard } from '../common/roles.guard';
import { RidesService } from './rides.service';
import { RideRequestDto, DriverOnlineDto, DriverOfflineDto } from './rides.dto';
import { Request } from 'express';

@Controller('rides')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class RidesController {
  constructor(private readonly ridesService: RidesService) {}

  @Post('request')
  @Roles('CUSTOMER')
  request(@Req() req: Request, @Body() dto: RideRequestDto) {
    return this.ridesService.requestRide((req as any).user.userId, dto);
  }

  @Post('driver/online')
  @Roles('DRIVER')
  driverOnline(@Req() req: Request, @Body() dto: DriverOnlineDto) {
    return this.ridesService.setDriverOnline((req as any).user.userId, dto.serviceType, dto.location);
  }

  @Post('driver/offline')
  @Roles('DRIVER')
  driverOffline(@Req() req: Request, @Body() dto: DriverOfflineDto) {
    return this.ridesService.setDriverOffline((req as any).user.userId, dto.serviceType);
  }

  @Get('admin/list')
  @Roles('ADMIN')
  listRides() {
    return this.ridesService.listRides();
  }
}
