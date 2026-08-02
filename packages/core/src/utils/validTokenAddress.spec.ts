import { isSolanaTokenAddress } from './validTokenAddress';

describe('validTokenAddress', () => {
  it('should isSolanaTokenAddress', async () => {
    expect(
      isSolanaTokenAddress('11111111111111111111111111111111')
    ).toBeTruthy();
    expect(
      isSolanaTokenAddress('So11111111111111111111111111111111111111112')
    ).toBeTruthy();
  });
});
