import type { Transaction, BankType } from './types';

/**
 * Utility type для маппинга сырых CSV строк в типизированные транзакции
 */
export type RowMapper<T extends BankType> = (
  row: string[],
  headers: string[]
) => Transaction & { bank: T };

/**
 * Utility type для трансформации данных транзакции
 */
export type TransactionTransformer<T extends Transaction> = (
  transaction: Transaction
) => T;

/**
 * Функция для безопасного получения значения из массива по индексу
 */
export function getRowValue(
  row: string[],
  index: number,
  defaultValue: string = ''
): string {
  return row[index]?.trim() || defaultValue;
}

/**
 * Функция для поиска индекса колонки по названию
 */
export function findColumnIndex(
  headers: string[],
  columnName: string
): number {
  return headers.findIndex(
    (header) => header.toLowerCase().trim() === columnName.toLowerCase().trim()
  );
}

/**
 * Utility type для создания type-safe маппера
 */
export type MapperConfig<T extends BankType> = {
  bank: T;
  mapper: RowMapper<T>;
};

