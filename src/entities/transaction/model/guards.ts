import type {
  Transaction,
  TinkoffTransaction,
  SberbankTransaction,
  AlfaTransaction,
  VtbTransaction,
  BankType,
} from './types';


export function isTinkoffTransaction(
  t: Transaction
): t is TinkoffTransaction {
  return t.bank === 'tinkoff' && 'operationDate' in t;
}

export function isSberbankTransaction(
  t: Transaction
): t is SberbankTransaction {
  return t.bank === 'sberbank';
}


export function isAlfaTransaction(t: Transaction): t is AlfaTransaction {
  return t.bank === 'alfa';
}

export function isVtbTransaction(t: Transaction): t is VtbTransaction {
  return t.bank === 'vtb';
}

export function isValidTransaction(t: unknown): t is Transaction {
  if (typeof t !== 'object' || t === null) {
    return false;
  }

  const transaction = t as Record<string, unknown>;

  return (
    'bank' in transaction &&
    typeof transaction.bank === 'string' &&
    ['sberbank', 'tinkoff', 'alfa', 'vtb'].includes(transaction.bank) &&
    'date' in transaction &&
    transaction.date instanceof Date &&
    'amount' in transaction &&
    typeof transaction.amount === 'number' &&
    'currency' in transaction &&
    typeof transaction.currency === 'string' &&
    'category' in transaction &&
    typeof transaction.category === 'string' &&
    'description' in transaction &&
    typeof transaction.description === 'string'
  );
}

// Проверка, является ли транзакция переводом
export function isTransfer(t: Transaction, bank: BankType): boolean {
  if (t.bank !== bank) {
    return false;
  }

  switch (bank) {
    case 'tinkoff':
      if (isTinkoffTransaction(t)) {
        return (
          t.category === 'Переводы' ||
          t.description.includes('Между своими счетами')
        );
      }
      return false;

    case 'sberbank':
      return t.category === 'Переводы';

    case 'alfa':
      return t.category === 'Переводы';

    case 'vtb':
      return t.category === 'Переводы';

    default:
      return false;
  }
}

