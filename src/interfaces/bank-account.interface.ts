/**
 * Represents a bank account balance from the BankCoreService.
 * This is the typed representation of the data returned by getBalances().
 */
export interface BankAccount {
  accountId: string;
  amount: number;
  currency: string;
}
