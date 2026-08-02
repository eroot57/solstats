import { formatSolanaAddress } from './formatAddress';

describe('formatAddress', () => {
  it('should formatSolanaAddress', () => {
    expect(
      formatSolanaAddress(
        '01234567890123456789012345678901'
      )
    ).toBe(
      '01234567890123456789012345678901'
    );
  });
});
