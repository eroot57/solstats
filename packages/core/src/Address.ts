/**
 * Represents the address systems.
 */
export const AddressSystem = {
  solana: 'solana',
} as const;

/**
 * Represents the type of address system.
 */
export type AddressSystemType =
  (typeof AddressSystem)[keyof typeof AddressSystem];
