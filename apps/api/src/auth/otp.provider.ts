export abstract class OtpProvider {
  abstract send(channel: 'email' | 'phone', destination: string, code: string): Promise<void>;
}
