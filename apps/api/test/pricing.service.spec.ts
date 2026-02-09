import { PricingService } from '../src/pricing/pricing.service';

describe('PricingService', () => {
  it('calculates minimum fare', () => {
    const service = new PricingService();
    const quote = service.quote(
      { baseFare: 1, perKm: 0.5, perMin: 0.2, minimumFare: 10 },
      1,
      1
    );
    expect(quote.price).toBe(10);
  });

  it('rejects out of bounds rates', () => {
    const service = new PricingService();
    expect(() =>
      service.quote({ baseFare: 0, perKm: 0.5, perMin: 0.2, minimumFare: 10 }, 1, 1)
    ).toThrow('baseFare out of bounds');
  });
});
