import { NetworkIdType } from '@sonarwatch/portfolio-core';
import { PublicKey } from '@solana/web3.js';
import { getClientSolana } from '../clients';
import { getDecimals as getDecimalsSolana } from '../solana/getDecimals';

type Decimal = number | null;

export async function getDecimalsForToken(
  address: string,
  networkId: NetworkIdType
): Promise<Decimal> {
  switch (networkId) {
    case 'solana': {
      const client = getClientSolana();
      return getDecimalsSolana(client, new PublicKey(address));
    }
    default:
      throw new Error('getDecimalsForToken : Network not supported');
  }
}
