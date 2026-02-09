import { Body, Controller, Get, Post, Req, UseGuards, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthRefreshDto, AuthStartDto, AuthVerifyDto } from './auth.dto';
import { AuthGuard } from '@nestjs/passport';
import { Request, Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('start')
  async start(@Body() dto: AuthStartDto) {
    return this.authService.startOtp(dto.channel, dto.destination, dto.roleHint);
  }

  @Post('verify')
  async verify(@Body() dto: AuthVerifyDto, @Res({ passthrough: true }) res: Response) {
    const tokens = await this.authService.verifyOtp(dto);
    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      sameSite: 'lax'
    });
    return tokens;
  }

  @Post('refresh')
  async refresh(@Body() dto: AuthRefreshDto) {
    return this.authService.refresh(dto.refreshToken);
  }

  @Post('logout')
  async logout(@Body() dto: AuthRefreshDto) {
    return this.authService.logout(dto.refreshToken);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('me')
  me(@Req() req: Request) {
    return { user: (req as any).user };
  }
}
