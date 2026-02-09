import { OtpProvider } from './otp.provider';

export class MockOtpProvider extends OtpProvider {
  async send(channel: 'email' | 'phone', destination: string, code: string): Promise<void> {
    // eslint-disable-next-line no-console
    console.log(`[OTP:${channel}] ${destination} -> ${code}`);
  }
}

export class TwilioOtpProvider extends OtpProvider {
  async send(): Promise<void> {
    throw new Error('Twilio OTP provider not implemented yet.');
  }
}

export class SendgridOtpProvider extends OtpProvider {
  async send(): Promise<void> {
    throw new Error('Sendgrid OTP provider not implemented yet.');
  }
}
