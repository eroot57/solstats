import {
  NetworkIdType,
  RpcEndpoint,
} from '@sonarwatch/portfolio-core';
import urlToRpcEndpoint from './urlToRpcEndpoint';

export function getUrlEndpoints(): Record<NetworkIdType, string> {
  return {
    solana:
      process.env['PORTFOLIO_SOLANA_RPC'] ||
      'https://api.mainnet-beta.solana.com',
  };
}

export function getUrlEndpoint(networkId: NetworkIdType): string {
  return getUrlEndpoints()[networkId];
}

export function getRpcEndpoints(): Record<NetworkIdType, RpcEndpoint> {
  const urlEndpoints = getUrlEndpoints();
  return Object.fromEntries(
    Object.entries(urlEndpoints).map(([key, value]) => [
      key,
      urlToRpcEndpoint(value),
    ])
  ) as Record<NetworkIdType, RpcEndpoint>;
}

export function getRpcEndpoint(networkId: NetworkIdType): RpcEndpoint {
  return getRpcEndpoints()[networkId];
}
