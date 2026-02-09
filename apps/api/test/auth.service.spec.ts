import { AuthService } from '../src/auth/auth.service';
import { JwtService } from '@nestjs/jwt';

const prisma = {
  otpChallenge: {
    findFirst: jest.fn()
  },
  user: {
    findUnique: jest.fn(),
    update: jest.fn()
  },
  session: {
    create: jest.fn()
  }
};

const otpProvider = { send: jest.fn() };

describe('AuthService', () => {
  it('verifies OTP and issues tokens', async () => {
    prisma.otpChallenge.findFirst.mockResolvedValue({
      id: 'otp-1',
      userId: 'user-1',
      expiresAt: new Date(Date.now() + 10000)
    });
    prisma.user.findUnique.mockResolvedValue({ id: 'user-1', role: 'CUSTOMER' });
    prisma.user.update.mockResolvedValue({});
    prisma.session.create.mockResolvedValue({});

    const authService = new AuthService(prisma as any, new JwtService({ secret: 'test' }), otpProvider as any);
    const tokens = await authService.verifyOtp({
      channel: 'email',
      destination: 'test@example.com',
      code: '123456',
      deviceId: 'device'
    });

    expect(tokens.accessToken).toBeDefined();
    expect(tokens.refreshToken).toBeDefined();
    expect(prisma.session.create).toHaveBeenCalled();
  });
});
