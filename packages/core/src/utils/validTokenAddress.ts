import { NetworkIdType } from '../Network';
import { AddressSystem, AddressSystemType } from '../Address';
import { networks } from '../constants';
import { isSolanaAddress } from './validAddress';
import { TokenAddressIsNotValideError } from '../errors';

export function isSolanaTokenAddress(address: string): boolean {
  return isSolanaAddress(address);
}
export function assertSolanaTokenAddress(address: string): void {
  if (!isSolanaTokenAddress(address))
    throw new TokenAddressIsNotValideError(address, AddressSystem.solana);
}

const validators: Record<AddressSystemType, (address: string) => boolean> = {
  [AddressSystem.solana]: isSolanaTokenAddress,
};

export function isTokenAddressValid(
  address: string,
  networkId: NetworkIdType
): boolean {
  const network = networks[networkId];
  if (!network) throw new Error(`NetworkId not supported: ${networkId}`);

  const validator = validators[network.addressSystem];
  return validator(address);
}

export function assertTokenAddressValid(
  address: string,
  networkId: NetworkIdType
): void {
  if (!isTokenAddressValid(address, networkId))
    throw new Error(`Address is not valid: [${networkId}][${address}]`);
}
