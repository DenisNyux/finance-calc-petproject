import type { Transaction, BankType } from '@/entities/transaction';

// Абстрактный базовый класс для парсеров разных банков
export abstract class BaseParser<T extends BankType> {
  protected abstract readonly bank: T;
  protected abstract readonly delimiter: string;


  abstract parseRow(row: string[], headers: string[]): Transaction & { bank: T };

  abstract validateRow(row: string[], headers: string[]): boolean;

  abstract getAmount(row: string[], headers: string[]): number;

  abstract isTransfer(row: string[], headers: string[]): boolean;

  // Получение значения из строки по индексу колонки, удаляет кавычки 
  protected getValue(
    row: string[],
    headers: string[],
    columnName: string,
    defaultValue: string = ''
  ): string {
    const index = this.findColumnIndex(headers, columnName);
    if (index >= 0 && row[index]) {
      const value = row[index].trim();
      return value.replace(/^["']|["']$/g, '');
    }
    return defaultValue;
  }

  protected findColumnIndex(headers: string[], columnName: string): number {
    const normalizedColumnName = columnName.toLowerCase().trim();
    return headers.findIndex((header) => {
      const cleanedHeader = header.replace(/^["']|["']$/g, '').trim();
      return cleanedHeader.toLowerCase() === normalizedColumnName;
    });
  }
}

