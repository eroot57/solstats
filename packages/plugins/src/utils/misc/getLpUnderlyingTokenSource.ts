import {
  NetworkId,
  NetworkIdType,
  TokenPrice,
  TokenPriceSource,
  coingeckoSourceId,
  formatTokenAddress,
  solanaNativeAddress,
  solanaNativeWrappedAddress,
} from '@sonarwatch/portfolio-core';
import { walletTokensPlatform } from '../../plugins/tokens/constants';
import getSourceWeight from './getSourceWeight';
import { minimumReserveValue } from './constants';
import { usdcSolanaMint } from '../solana';

export const defaultAcceptedPairs = new Map<NetworkIdType, string[]>([
  [
    NetworkId.solana,
    [
      solanaNativeAddress,
      solanaNativeWrappedAddress,
      usdcSolanaMint, // USDC
      'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB', // USDT
      '2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo', // PYUSD
    ].map((a) => formatTokenAddress(a, NetworkId.solana)),
  ],
]);

export type PoolUnderlying = {
  address: string;
  reserveAmount: number;
  decimals: number;
  weight?: number;
  tokenPrice?: TokenPrice;
};

type KnownPoolUnderlying = PoolUnderlying & {
  price: number;
};

export type GetLpUnderlyingTokenSourceParams = {
  networkId: NetworkIdType;
  sourceId: string;
  poolUnderlyings: PoolUnderlying[];
  platformId?: string;
  acceptedPairs?: string[];
  minReserveValue?: number;
  liquidityName?: string;
  elementName?: string;
};

export function getLpUnderlyingTokenSource(
  params: GetLpUnderlyingTokenSourceParams
) {
  let { platformId, acceptedPairs, minReserveValue } = params;
  const { networkId, poolUnderlyings, sourceId, liquidityName, elementName } =
    params;
  if (!platformId) platformId = walletTokensPlatform.id;
  if (!acceptedPairs) acceptedPairs = defaultAcceptedPairs.get(networkId);
  if (acceptedPairs === undefined) return [];
  if (acceptedPairs.length === 0) return [];
  if (!minReserveValue) minReserveValue = minimumReserveValue;

  // Verify underlyings weights
  let totalWeight = poolUnderlyings.reduce(
    (partialSum, p) => partialSum + (p.weight || 0),
    0
  );
  if (totalWeight === 0) totalWeight = 1;
  if (totalWeight > 1.01)
    throw new Error(`Weights are greater than 1: ${totalWeight}`);
  if (totalWeight < 0.99)
    throw new Error(`Weights are smaller than 1: ${totalWeight}`);

  let knownUnderlying: KnownPoolUnderlying | undefined;
  const fAddresses = poolUnderlyings.map((u) =>
    formatTokenAddress(u.address, networkId)
  );

  let knownReserveValue: number | undefined;
  for (let i = 0; i < poolUnderlyings.length; i++) {
    const u = poolUnderlyings[i];
    if (!u.tokenPrice) continue;
    if (!acceptedPairs.includes(fAddresses[i])) continue;
    const reserveValue = u.tokenPrice.price * u.reserveAmount;
    if (
      knownUnderlying &&
      knownReserveValue &&
      knownReserveValue > reserveValue
    )
      continue;

    knownUnderlying = u as KnownPoolUnderlying;
    knownReserveValue = reserveValue;
  }
  if (!knownUnderlying || !knownReserveValue) return [];
  if (knownReserveValue < minReserveValue) return [];

  const knownUnderlayingAddress = formatTokenAddress(
    knownUnderlying.address,
    networkId
  );
  const sources: TokenPriceSource[] = [];
  for (let i = 0; i < poolUnderlyings.length; i++) {
    const u = poolUnderlyings[i];
    if (knownUnderlayingAddress === fAddresses[i]) continue;
    if (acceptedPairs.includes(fAddresses[i])) continue;
    if (
      u.tokenPrice &&
      u.tokenPrice.sources.some((s) => s.id === coingeckoSourceId)
    )
      continue;

    let weightFactor = 1;
    if (u.weight && knownUnderlying.weight)
      weightFactor = u.weight / knownUnderlying.weight;
    const price = (weightFactor * knownReserveValue) / u.reserveAmount;

    const source: TokenPriceSource = {
      id: sourceId,
      networkId,
      platformId: walletTokensPlatform.id,
      address: fAddresses[i],
      decimals: u.decimals,
      price,
      weight: getSourceWeight(knownReserveValue),
      timestamp: Date.now(),
      liquidityName,
      elementName,
    };
    sources.push(source);
  }

  return sources;
}
