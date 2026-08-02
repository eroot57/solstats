import { base58 } from '@metaplex-foundation/umi-serializers-encodings';
import { AddressSystem, AddressSystemType } from '../Address';
import { AddressIsNotValidError } from '../errors/AddressIsNotValidError';

export function isSolanaAddress(address: string): boolean {
  if (
    // Lowest address (32 bytes of zeroes)
    address.length < 32 ||
    // Highest address (32 bytes of 255)
    address.length > 44
  ) {
    return false;
  }
  // Slow-path; actually attempt to decode the input string.

  try {
    const bytes = base58.serialize(address);
    const numBytes = bytes.byteLength;
    if (numBytes !== 32) {
      return false;
    }
    return true;
  } catch (error) {
    return false;
  }
}
export function assertSolanaAddress(address: string): void {
  if (!isSolanaAddress(address))
    throw new AddressIsNotValidError(address, AddressSystem.solana);
}

const validators: Record<AddressSystemType, (address: string) => boolean> = {
  [AddressSystem.solana]: isSolanaAddress,
};

export function getAddressSystem(address: string): AddressSystemType | null {
  for (const [addressSystem, validator] of Object.entries(validators)) {
    if (validator(address)) return addressSystem as AddressSystemType;
  }
  return null;
}

export function assertAddressSystem(address: string): AddressSystemType {
  const addressSystem = getAddressSystem(address);
  if (!addressSystem) throw new AddressIsNotValidError(address);
  return addressSystem;
}

export function isAddress(
  address: string,
  addressSystem: AddressSystemType
): boolean {
  const validator = validators[addressSystem];
  return validator(address);
}

export function assertAddress(
  address: string,
  addressSystem: AddressSystemType
): void {
  if (!isAddress(address, addressSystem))
    throw new AddressIsNotValidError(address, addressSystem);
}
