import {
  AddressSystem,
  AddressSystemType,
  NetworkIdType,
} from '@sonarwatch/portfolio-core';

export async function getBlankNetworkIds(
  address: string,
  addressSystem: AddressSystemType
): Promise<NetworkIdType[]> {
  switch (addressSystem) {
    case AddressSystem.solana:
      return [];
    default:
      return [];
  }
}
