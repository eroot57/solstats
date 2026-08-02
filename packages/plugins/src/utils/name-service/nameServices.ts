import { NameService } from './types';
import { nameService as bonfidaNameService } from './services/bonfida';
import { nameService as allDomainsNameService } from './services/allDomains';

export const nameServices: NameService[] = [
  bonfidaNameService,
  // Please leave allDomainsNameService at the end.
  allDomainsNameService,
];
