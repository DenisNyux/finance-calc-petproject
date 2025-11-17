import type { BankType, Transaction, Statistics } from './types';

export interface SerializedTinkoffTransaction {
  bank: 'tinkoff';
  date: string;
  operationDate: string;
  paymentDate: string | null;
  amount: number;
  currency: string;
  category: string;
  description: string;
  cardNumber: string | null;
  status: string;
  mcc: string | null;
  cashback: number | null;
  bonuses: number | null;
}

export interface SerializedBaseTransaction {
  bank: BankType;
  date: string;
  amount: number;
  currency: string;
  category: string;
  description: string;
}

export type SerializedTransaction = SerializedTinkoffTransaction | SerializedBaseTransaction;


export interface SerializedStatistics {
  totalIncome: number;
  totalExpense: number;
  difference: number;
  incomeCount: number;
  expenseCount: number;
  period: {
    minDate: string | null;
    maxDate: string | null;
  };
}

export function serializeTransaction(transaction: Transaction): SerializedTransaction {
  if (transaction.bank === 'tinkoff') {
    return {
      ...transaction,
      date: transaction.date.toISOString(),
      operationDate: transaction.operationDate.toISOString(),
      paymentDate: transaction.paymentDate?.toISOString() || null,
    };
  }
  return {
    ...transaction,
    date: transaction.date.toISOString(),
  };
}


function isSerializedTinkoffTransaction(
  serialized: SerializedTransaction
): serialized is SerializedTinkoffTransaction {
  return serialized.bank === 'tinkoff' && 'operationDate' in serialized;
}

export function deserializeTransaction(
  serialized: SerializedTransaction
): Transaction {
  if (isSerializedTinkoffTransaction(serialized)) {
    return {
      ...serialized,
      date: new Date(serialized.date),
      operationDate: new Date(serialized.operationDate),
      paymentDate: serialized.paymentDate ? new Date(serialized.paymentDate) : null,
    } as Transaction;
  }
  return {
    ...serialized,
    date: new Date(serialized.date),
  } as Transaction;
}

export function serializeStatistics(statistics: Statistics): SerializedStatistics {
  return {
    ...statistics,
    period: {
      minDate: statistics.period.minDate?.toISOString() || null,
      maxDate: statistics.period.maxDate?.toISOString() || null,
    },
  };
}

export function deserializeStatistics(
  serialized: SerializedStatistics
): Statistics {
  return {
    ...serialized,
    period: {
      minDate: serialized.period.minDate ? new Date(serialized.period.minDate) : null,
      maxDate: serialized.period.maxDate ? new Date(serialized.period.maxDate) : null,
    },
  };
}

