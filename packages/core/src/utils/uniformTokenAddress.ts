import { NetworkIdType } from '../Network';
import { AddressSystem, AddressSystemType } from '../Address';
import { networks } from '../constants';
import { uniformSolanaAddress } from './uniformAddress';

export type UniTokenAddress = string;

export function uniformSolanaTokenAddress(address: string): UniTokenAddress {
  return uniformSolanaAddress(address);
}

const uniformers: Record<
  AddressSystemType,
  (address: string) => UniTokenAddress
> = {
  [AddressSystem.solana]: uniformSolanaTokenAddress,
};

export function uniformTokenAddress(
  address: string,
  networkId: NetworkIdType
): UniTokenAddress {
  const network = networks[networkId];
  if (!network) throw new Error(`NetworkId not supported: ${networkId}`);

  const uniformer = uniformers[network.addressSystem];
  return uniformer(address);
}

export function uniformTokenAddressFromAddressSystem(
  address: string,
  addressSystem: AddressSystemType
): UniTokenAddress {
  const uniformer = uniformers[addressSystem];
  return uniformer(address);
}
