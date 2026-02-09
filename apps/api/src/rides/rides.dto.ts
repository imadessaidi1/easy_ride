import { IsIn, IsString, MinLength, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class CoordinatesDto {
  @Type(() => Number)
  lat!: number;

  @Type(() => Number)
  lng!: number;
}

class LocationPointDto {
  @IsString()
  label?: string;

  @ValidateNested()
  @Type(() => CoordinatesDto)
  coordinates!: CoordinatesDto;
}

export class RideRequestDto {
  @IsString()
  @MinLength(8)
  idempotencyKey!: string;

  @IsIn(['ECO', 'STANDARD', 'PREMIUM'])
  serviceType!: string;

  @ValidateNested()
  @Type(() => LocationPointDto)
  pickup!: LocationPointDto;

  @ValidateNested()
  @Type(() => LocationPointDto)
  dropoff!: LocationPointDto;
}

export class DriverOnlineDto {
  @IsIn(['ECO', 'STANDARD', 'PREMIUM'])
  serviceType!: string;

  @Type(() => CoordinatesDto)
  location!: CoordinatesDto;
}

export class DriverOfflineDto {
  @IsIn(['ECO', 'STANDARD', 'PREMIUM'])
  serviceType!: string;
}
