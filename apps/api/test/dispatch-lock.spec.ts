import { DispatchService } from '../src/dispatch/dispatch.service';

class FakeRedis {
  private store = new Map<string, string>();

  async set(key: string, value: string, mode: string, option: string, ttl: number) {
    if (mode === 'NX' && this.store.has(key)) {
      return null;
    }
    this.store.set(key, value);
    return 'OK';
  }
}

describe('Dispatch lock', () => {
  it('prevents double accept with lock', async () => {
    const redis = { client: new FakeRedis() };
    const prisma = {};
    const websocket = { emitToRoom: jest.fn() };
    const pricing = {};

    const service = new DispatchService(redis as any, prisma as any, websocket as any, pricing as any);
    const first = await service.acquireRideRequestLock('req-1', 'driver-1');
    const second = await service.acquireRideRequestLock('req-1', 'driver-2');

    expect(first).toBe('OK');
    expect(second).toBeNull();
  });
});
