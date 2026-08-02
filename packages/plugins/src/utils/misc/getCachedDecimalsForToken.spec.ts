import { formatTokenAddress, NetworkId } from '@sonarwatch/portfolio-core';
import { Cache } from '../../Cache';
import { getCachedDecimalsForToken } from './getCachedDecimalsForToken';

describe('getDecimalsForToken', () => {
  it('should use cache', async () => {
    const cache = new Cache({
      type: 'memory',
      params: {},
    });

    const networkId = NetworkId.solana;
    const address =
      'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';
    const expectedDecimals = 6;

    const solDecimals = await getCachedDecimalsForToken(
      cache,
      address,
      networkId
    );

    expect(solDecimals).not.toBeUndefined();
    expect(solDecimals).toBe(expectedDecimals);

    const cachedSolDecimals = await cache.getItem<number | null>(
      formatTokenAddress(address, networkId),
      {
        prefix: 'decimalsfortoken',
        networkId,
      }
    );

    expect(cachedSolDecimals).not.toBeUndefined();
    expect(cachedSolDecimals).toBe(expectedDecimals);

    const solDecimals2 = await getCachedDecimalsForToken(
      cache,
      address,
      networkId
    );
    expect(solDecimals2).not.toBeUndefined();
    expect(solDecimals2).toBe(expectedDecimals);
  });
});
