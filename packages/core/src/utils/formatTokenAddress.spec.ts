import { NetworkId, NetworkIdType } from '../Network';
import {
  solanaNativeAddress,
  solanaNativeWrappedAddress,
} from '../constants';
import { formatTokenAddress } from './formatTokenAddress';

describe('formatTokenAddress', () => {
  it('should format Solana token address correctly', () => {
    const networkId: NetworkIdType = NetworkId.solana;
    const fTokenAddress = formatTokenAddress(solanaNativeAddress, networkId);
    const fTokenAddress2 = formatTokenAddress(
      solanaNativeWrappedAddress,
      networkId
    );
    expect(solanaNativeAddress).toBe(fTokenAddress);
    expect(solanaNativeWrappedAddress).toBe(fTokenAddress2);
  });
});
