import { AddressSystem } from '../Address';
import { Network, NetworkId, NetworkIdType } from '../Network';
import { solanaNativeAddress, solanaNativeDecimals } from './addresses';

export const solanaNetwork: Network = {
  id: NetworkId.solana,
  name: 'Solana',
  image:
    'https://sonarwatch.github.io/portfolio/assets/images/networks/solana.webp',
  addressSystem: AddressSystem.solana,
  chainId: 101,
  native: {
    address: solanaNativeAddress,
    decimals: solanaNativeDecimals,
    coingeckoId: 'solana',
  },
  nativeWrapped: null,
  isLive: true,
  geckoId: 'solana',
  llamaId: 'Solana',
  tokenListUrl:
    'https://github.com/sonarwatch/token-lists/releases/latest/download/sonarwatch.solana.tokenlist.json',
};

export const networks: Record<NetworkIdType, Network> = {
  [NetworkId.solana]: solanaNetwork,
};

export const networksAsArray = Object.values(networks);
