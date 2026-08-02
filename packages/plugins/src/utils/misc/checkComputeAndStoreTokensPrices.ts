import {
  NetworkId,
  NetworkIdType,
  TokenPriceSource,
  solanaNativeWrappedAddress,
} from '@sonarwatch/portfolio-core';
import BigNumber from 'bignumber.js';
import { Cache } from '../../Cache';
import getSourceWeight from './getSourceWeight';
import { getCachedDecimalsForToken } from './getCachedDecimalsForToken';
import { walletTokensPlatform } from '../../plugins/tokens/constants';
import { usdcSolanaMint } from '../solana';
import { mSOLMint } from '../../plugins/marinade/constants';
import { jitoSOLMint } from '../../plugins/jito/constants';
import { networks } from '@sonarwatch/portfolio-core';

export type TokenInfo = {
  mint: string;
  decimal?: number;
  rawReserve: BigNumber;
};

export type PartialTokenUnderlying = {
  networkId: NetworkIdType;
  address: string;
  decimals: number;
  price: number;
};

/**
 * @deprecated
 * This function has been deprecated. Use the getLpUnderlyingTokenSource instead.
 * This list is used to avoid calulating low liquidity tokens with others low liquidity tokens.
 * To prevent wrong prices (with very low precision) to be calculated, we setup a list of tokens to rely on.
 * These tokens have very low chance of having price manipulation.
 * Therefore, they can be safely used to compute other tokens prices.
 *
 * If you think other tokens should be added to this list, please send a PR.
 */
export const tokensToRelyOnByNetwork: Map<NetworkIdType, string[]> = new Map([
  [
    NetworkId.solana,
    [
      networks.solana.native.address,
      solanaNativeWrappedAddress, // WSOL
      jitoSOLMint, // jito SOL
      mSOLMint, // mSOL
      '7dHbWXmci3dT8UFYWYZweBLXgycu7Y3iL6trKn1Y7ARj', // lido SOL
      usdcSolanaMint, // USDC
      'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB', // USDT
    ],
  ],
]);

/**
 * @deprecated
 * This function has been deprecated. Use the getLpUnderlyingTokenSource instead.
 * This list is used to avoid calulating low liquidity tokens with others low liquidity tokens.
 * To prevent wrong prices (with very low precision) to be calculated, we setup a list of tokens to rely on.
 * These tokens have very low chance of having price manipulation.
 * Therefore, they can be safely used to compute other tokens prices.
 */
export default async function checkComputeAndStoreTokensPrices(
  cache: Cache,
  source: string,
  networkId: NetworkIdType,
  tokenX: TokenInfo,
  tokenY: TokenInfo
): Promise<
  | {
      partialTokenUnderlyingX: PartialTokenUnderlying;
      partialTokenUnderlyingY: PartialTokenUnderlying;
    }
  | undefined
> {
  const tokensToRelyOn = tokensToRelyOnByNetwork.get(networkId);

  if (!tokensToRelyOn) return undefined;

  if (
    !tokensToRelyOn.includes(tokenX.mint) &&
    !tokensToRelyOn.includes(tokenY.mint)
  )
    return undefined;

  const tokenPrices = await cache.getTokenPrices(
    [tokenX.mint, tokenY.mint],
    networkId
  );
  const tokenPriceX = tokenPrices[0];
  const tokenPriceY = tokenPrices[1];
  if (!tokenPriceX && !tokenPriceY) return undefined;

  let partialTokenUnderlyingX;
  let partialTokenUnderlyingY;

  if (tokenPriceX && tokenPriceY) {
    partialTokenUnderlyingX = {
      networkId,
      address: tokenX.mint,
      decimals: tokenPriceX.decimals,
      price: tokenPriceX.price,
    };

    partialTokenUnderlyingY = {
      networkId,
      address: tokenY.mint,
      decimals: tokenPriceY.decimals,
      price: tokenPriceY.price,
    };
    return { partialTokenUnderlyingX, partialTokenUnderlyingY };
  }

  if (!tokenPriceX || !tokenPriceY) {
    let decimalsTokenX: number | null;
    if (tokenX.decimal) {
      decimalsTokenX = tokenX.decimal;
    } else if (tokenPriceX) {
      decimalsTokenX = tokenPriceX.decimals;
    } else {
      decimalsTokenX = await getCachedDecimalsForToken(
        cache,
        tokenX.mint,
        networkId
      );
    }

    let decimalsTokenY;
    if (tokenY.decimal) {
      decimalsTokenY = tokenY.decimal;
    } else if (tokenPriceY) {
      decimalsTokenY = tokenPriceY.decimals;
    } else {
      decimalsTokenY = await getCachedDecimalsForToken(
        cache,
        tokenY.mint,
        networkId
      );
    }

    if (decimalsTokenX === null || decimalsTokenY === null) return undefined;

    const tokenXReserve = tokenX.rawReserve.dividedBy(10 ** decimalsTokenX);
    const tokenYReserve = tokenY.rawReserve.dividedBy(10 ** decimalsTokenY);

    let priceX: number;
    let priceY: number;

    if (!tokenPriceX && tokenPriceY) {
      priceX = tokenYReserve
        .multipliedBy(tokenPriceY.price)
        .dividedBy(tokenXReserve)
        .toNumber();
      priceY = tokenPriceY.price;
    } else if (!tokenPriceY && tokenPriceX) {
      priceX = tokenPriceX.price;
      priceY = tokenXReserve
        .multipliedBy(tokenPriceX.price)
        .dividedBy(tokenYReserve)
        .toNumber();
    } else {
      return undefined;
    }

    const weight = getSourceWeight(
      tokenXReserve.multipliedBy(priceX).multipliedBy(2)
    );

    const address = tokenPriceX ? tokenY.mint : tokenX.mint;
    const price = tokenPriceX ? priceY : priceX;
    const decimals = tokenPriceX ? decimalsTokenY : decimalsTokenX;
    if (decimals === undefined) return undefined;

    const tokenPriceSourceDest: TokenPriceSource = {
      id: source,
      weight,
      address,
      networkId,
      platformId: walletTokensPlatform.id,
      decimals,
      price,
      timestamp: Date.now(),
    };

    partialTokenUnderlyingX = {
      networkId,
      address: tokenX.mint,
      decimals: decimalsTokenX,
      price: priceX,
    };

    partialTokenUnderlyingY = {
      networkId,
      address: tokenY.mint,
      decimals: decimalsTokenY,
      price: priceY,
    };

    await cache.setTokenPriceSource(tokenPriceSourceDest);
    return { partialTokenUnderlyingX, partialTokenUnderlyingY };
  }
  return undefined;
}
