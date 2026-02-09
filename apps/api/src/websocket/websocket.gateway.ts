import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket
} from '@nestjs/websockets';
import { JwtService } from '@nestjs/jwt';
import { Inject, forwardRef } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { DispatchService } from '../dispatch/dispatch.service';

@WebSocketGateway({ cors: { origin: '*' } })
export class WebsocketGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  constructor(
    private readonly jwt: JwtService,
    @Inject(forwardRef(() => DispatchService))
    private readonly dispatchService: DispatchService
  ) {}

  async handleConnection(client: Socket) {
    const token = client.handshake.auth?.token || client.handshake.headers?.authorization?.replace('Bearer ', '');
    if (!token) {
      client.disconnect();
      return;
    }
    try {
      const payload = this.jwt.verify(token, { secret: process.env.JWT_SECRET || 'dev' }) as { sub: string; role: string };
      client.data.userId = payload.sub;
      client.data.role = payload.role;
      client.join(`${payload.role.toLowerCase()}:${payload.sub}`);
      if (payload.role === 'DRIVER') {
        client.join(`driver:${payload.sub}`);
      }
      if (payload.role === 'CUSTOMER') {
        client.join(`customer:${payload.sub}`);
      }
    } catch (error) {
      client.disconnect();
    }
  }

  handleDisconnect(): void {
    return;
  }

  @SubscribeMessage('offer.response')
  async offerResponse(@MessageBody() body: { requestId: string; response: 'ACCEPT' | 'REJECT' }, @ConnectedSocket() client: Socket) {
    const driverId = client.data.userId;
    if (!driverId) return;
    await this.dispatchService.handleOfferResponse(driverId, body.requestId, body.response);
  }

  emitToRoom(room: string, event: string, payload: unknown) {
    this.server.to(room).emit(event, payload);
  }
}
