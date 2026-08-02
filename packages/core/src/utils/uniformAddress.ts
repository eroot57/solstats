import { assertSolanaAddress } from './validAddress';
import { NetworkIdType } from '../Network';
import { AddressSystem, AddressSystemType } from '../Address';
import { networks } from '../constants';

export function uniformSolanaAddress(address: string) {
  assertSolanaAddress(address);
  return address;
}

const uniformers: Record<AddressSystemType, (address: string) => string> = {
  [AddressSystem.solana]: uniformSolanaAddress,
};

export function uniformAddress(
  address: string,
  addressSystem: AddressSystemType
) {
  const uniformer = uniformers[addressSystem];
  return uniformer(address);
}

export function uniformAddressByNetworkId(
  address: string,
  networkId: NetworkIdType
) {
  const network = networks[networkId];
  if (!network) throw new Error(`NetworkId not supported: ${networkId}`);
  return uniformAddress(address, network.addressSystem);
}
