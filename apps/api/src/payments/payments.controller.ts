import { Controller, Post, Req } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { Request } from 'express';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly payments: PaymentsService) {}

  @Post('webhook')
  async webhook(@Req() req: Request) {
    const signature = req.headers['stripe-signature'];
    return this.payments.handleWebhook(req.body as Buffer, signature);
  }
}
