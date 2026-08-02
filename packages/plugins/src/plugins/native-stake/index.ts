import { Platform } from '@sonarwatch/portfolio-core';
import { Job } from '../../Job';
import { Fetcher } from '../../Fetcher';
import solanaFetcher from './solana/solanaFetcher';
import { nativeStakePlatform } from './constants';
import solanaEpochJob from './solana/solanaEpochJob';
import solanaValidatorsJob from './solana/solanaValidatorsJob';

export const platforms: Platform[] = [nativeStakePlatform];
export const jobs: Job[] = [solanaEpochJob, solanaValidatorsJob];
export const fetchers: Fetcher[] = [solanaFetcher];
