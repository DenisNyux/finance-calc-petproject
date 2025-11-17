import type { Transaction, BankType } from '@/entities/transaction';
import { isTransfer } from '@/entities/transaction/model/guards';

/**
 * Фильтрация переводов из массива транзакций
 */
export function filterTransfers(
  transactions: Transaction[],
  exclude: boolean,
  bank: BankType
): Transaction[] {
  if (!exclude) {
    return transactions;
  }

  return transactions.filter((transaction) => !isTransfer(transaction, bank));
}

