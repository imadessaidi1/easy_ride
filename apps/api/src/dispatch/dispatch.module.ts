import { Module, forwardRef } from '@nestjs/common';
import { DispatchService } from './dispatch.service';
import { WebsocketModule } from '../websocket/websocket.module';
import { PricingModule } from '../pricing/pricing.module';

@Module({
  imports: [forwardRef(() => WebsocketModule), PricingModule],
  providers: [DispatchService],
  exports: [DispatchService]
})
export class DispatchModule {}
