import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../common/prisma.service';
import { OtpProvider } from './otp.provider';
import { addSeconds } from './auth.utils';
import { randomInt } from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly otpProvider: OtpProvider
  ) {}

  async startOtp(channel: 'email' | 'phone', destination: string, roleHint?: string) {
    const code = `${randomInt(100000, 999999)}`;
    const expiresAt = addSeconds(new Date(), Number(process.env.OTP_CODE_TTL || 300));

    let user = await this.prisma.user.findFirst({
      where: channel === 'email' ? { email: destination } : { phone: destination }
    });

    if (!user) {
      user = await this.prisma.user.create({
        data: {
          role: (roleHint as any) || 'CUSTOMER',
          email: channel === 'email' ? destination : null,
          phone: channel === 'phone' ? destination : null
        }
      });
    }

    await this.prisma.otpChallenge.create({
      data: {
        channel,
        destination,
        code,
        expiresAt,
        userId: user.id
      }
    });

    await this.otpProvider.send(channel, destination, code);
    return { status: 'sent' };
  }

  async verifyOtp(payload: { channel: 'email' | 'phone'; destination: string; code: string; deviceId: string }) {
    const challenge = await this.prisma.otpChallenge.findFirst({
      where: {
        channel: payload.channel,
        destination: payload.destination,
        code: payload.code
      },
      orderBy: { createdAt: 'desc' }
    });

    if (!challenge || challenge.expiresAt < new Date()) {
      throw new UnauthorizedException('OTP invalid');
    }

    const user = await this.prisma.user.findUnique({ where: { id: challenge.userId || '' } });
    if (!user) {
      throw new UnauthorizedException('User missing');
    }

    await this.prisma.user.update({
      where: { id: user.id },
      data: payload.channel === 'email' ? { emailVerified: true } : { phoneVerified: true }
    });

    const accessToken = this.jwt.sign({ sub: user.id, role: user.role });
    const refreshToken = this.jwt.sign(
      { sub: user.id, role: user.role },
      {
        secret: process.env.JWT_REFRESH_SECRET || 'dev_refresh',
        expiresIn: process.env.JWT_REFRESH_TTL || '30d'
      }
    );

    await this.prisma.session.create({
      data: {
        userId: user.id,
        refreshToken,
        deviceId: payload.deviceId,
        expiresAt: addSeconds(new Date(), 30 * 24 * 60 * 60)
      }
    });

    return { accessToken, refreshToken };
  }

  async refresh(refreshToken: string) {
    const session = await this.prisma.session.findFirst({ where: { refreshToken } });
    if (!session || session.expiresAt < new Date()) {
      throw new UnauthorizedException('Refresh expired');
    }
    const user = await this.prisma.user.findUnique({ where: { id: session.userId } });
    if (!user) {
      throw new UnauthorizedException('User missing');
    }

    const accessToken = this.jwt.sign({ sub: user.id, role: user.role });
    const newRefreshToken = this.jwt.sign(
      { sub: user.id, role: user.role },
      {
        secret: process.env.JWT_REFRESH_SECRET || 'dev_refresh',
        expiresIn: process.env.JWT_REFRESH_TTL || '30d'
      }
    );

    await this.prisma.session.update({
      where: { id: session.id },
      data: {
        refreshToken: newRefreshToken,
        expiresAt: addSeconds(new Date(), 30 * 24 * 60 * 60)
      }
    });

    return { accessToken, refreshToken: newRefreshToken };
  }

  async logout(refreshToken: string) {
    await this.prisma.session.deleteMany({ where: { refreshToken } });
    return { status: 'ok' };
  }
}
