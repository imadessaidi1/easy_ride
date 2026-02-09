import { Injectable } from '@nestjs/common';
import Stripe from 'stripe';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class PaymentsService {
  private readonly stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
    apiVersion: '2024-06-20'
  });

  constructor(private readonly prisma: PrismaService) {}

  async createPaymentIntent(rideId: string, amount: number) {
    const intent = await this.stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'eur',
      capture_method: 'manual',
      metadata: { rideId }
    });
    await this.prisma.ride.update({ where: { id: rideId }, data: { paymentStatus: 'AUTHORIZED' } });
    return intent;
  }

  async capturePayment(rideId: string, paymentIntentId: string) {
    await this.stripe.paymentIntents.capture(paymentIntentId);
    await this.prisma.ride.update({ where: { id: rideId }, data: { paymentStatus: 'CAPTURED' } });
  }

  async handleWebhook(payload: Buffer, signature: string | string[] | undefined) {
    const secret = process.env.STRIPE_WEBHOOK_SECRET || '';
    const event = this.stripe.webhooks.constructEvent(payload, signature as string, secret);
    if (event.type === 'payment_intent.succeeded') {
      const intent = event.data.object as Stripe.PaymentIntent;
      const rideId = intent.metadata.rideId;
      if (rideId) {
        await this.prisma.ride.update({ where: { id: rideId }, data: { paymentStatus: 'SUCCEEDED' } });
      }
    }
    return { received: true };
  }
}
