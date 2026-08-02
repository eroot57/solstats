import { AddressSystemType } from './Address';

/**
 * Network IDs.
 */
export const NetworkId = {
  solana: 'solana',
} as const;

/**
 * Represents the type of a network ID.
 */
export type NetworkIdType = (typeof NetworkId)[keyof typeof NetworkId];

/**
 * Represents a network.
 */
export type Network = {
  id: NetworkIdType;
  name: string;
  addressSystem: AddressSystemType;
  chainId: number;
  native: {
    address: string;
    decimals: number;
    coingeckoId: string;
  };
  nativeWrapped: {
    address: string;
    decimals: number;
    coingeckoId: string;
  } | null;
  isLive: boolean;
  geckoId: string;
  llamaId: string;
  tokenListUrl: string;
  description?: string;
  website?: string;
  image?: string;
  discord?: string;
  twitter?: string;
  medium?: string;
};
