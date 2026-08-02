import { AddressSystem } from '../Address';
import { NameChecker } from './types';

// ## Bonfida
export const bonfidaNameChecker: NameChecker = {
  addressSystem: AddressSystem.solana,
  checker(name) {
    return name.endsWith('.sol');
  },
};
// ## Glow
export const glowNameChecker: NameChecker = {
  addressSystem: AddressSystem.solana,
  checker(name) {
    return name.endsWith('.glow');
  },
};
// ## AllDomains
export const allDomainsNameChecker: NameChecker = {
  addressSystem: AddressSystem.solana,
  checker(name) {
    return name.split(".").length === 2;
  },
};

export const nameCheckers: NameChecker[] = [
  bonfidaNameChecker,
  glowNameChecker,
  // Please leave allDomains at the end.
  allDomainsNameChecker,
];
