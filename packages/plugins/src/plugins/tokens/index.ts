import { NetworkId, Platform } from '@sonarwatch/portfolio-core';
import { Job } from '../../Job';
import { Fetcher } from '../../Fetcher';

import { walletNftsPlatform, walletTokensPlatform } from './constants';
import jobGenerator from './jobGenerator';
import solanaFetcher from './fetchers/solana';
import solanaNativeFetcher from './fetchers/solana-native';
import solanaNftsUnderlyingsFetcher from './fetchers/solana-nfts-underlyings';
import getTokenListsJob from './getTokenListsJob';
import solanaSimpleFetcher from './fetchers/solana-simple';

export const platforms: Platform[] = [walletTokensPlatform, walletNftsPlatform];
export const jobs: Job[] = [
  jobGenerator(NetworkId.solana),
  getTokenListsJob(NetworkId.solana),
];

export const fetchers: Fetcher[] = [
  solanaFetcher,
  solanaNativeFetcher,
  solanaNftsUnderlyingsFetcher,
];

export { solanaSimpleFetcher };
