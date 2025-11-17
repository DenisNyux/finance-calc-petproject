export type BankType = 'sberbank' | 'tinkoff' | 'alfa' | 'vtb';

export interface BaseTransaction {
  bank: BankType;
  date: Date;
  amount: number;
  currency: string;
  category: string;
  description: string;
}

export interface TinkoffTransaction extends BaseTransaction {
  bank: 'tinkoff';
  operationDate: Date;
  paymentDate: Date | null;
  cardNumber: string | null;
  status: string;
  mcc: string | null;
  cashback: number | null;
  bonuses: number | null;
}

export interface SberbankTransaction extends BaseTransaction {
  bank: 'sberbank';
  // Добавить при реализации сбера
}

export interface AlfaTransaction extends BaseTransaction {
  bank: 'alfa';
  // Добавить при реализации альфа
}

export interface VtbTransaction extends BaseTransaction {
  bank: 'vtb';
  // Добавить при реализации втб
}

export type Transaction =
  | TinkoffTransaction
  | SberbankTransaction
  | AlfaTransaction
  | VtbTransaction;

export interface CategoryGroup {
  category: string;
  transactionCount: number;
  totalIncome: number;
  totalExpense: number;
}

export interface Statistics {
  totalIncome: number;
  totalExpense: number;
  difference: number;
  incomeCount: number;
  expenseCount: number;
  period: {
    minDate: Date | null;
    maxDate: Date | null;
  };
}

export type ParserConfig = {
  [K in BankType]: {
    delimiter: string;
    dateFormat: string;
    amountColumn: string;
    categoryColumn: string;
    transferCategories: readonly string[];
    transferDescriptions?: readonly string[];
  };
};

