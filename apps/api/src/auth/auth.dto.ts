import { IsIn, IsOptional, IsString, MinLength } from 'class-validator';
import type { UserRole } from '@easy-ride/shared-types';

export class AuthStartDto {
  @IsIn(['email', 'phone'])
  channel!: 'email' | 'phone';

  @IsString()
  @MinLength(3)
  destination!: string;

  @IsOptional()
  roleHint?: UserRole;
}

export class AuthVerifyDto extends AuthStartDto {
  @IsString()
  @MinLength(4)
  code!: string;

  @IsString()
  @MinLength(3)
  deviceId!: string;
}

export class AuthRefreshDto {
  @IsString()
  refreshToken!: string;
}
