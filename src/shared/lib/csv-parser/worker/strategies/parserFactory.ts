import type { BankType } from '@/entities/transaction';
import { BaseParser } from './baseParser';
import { TinkoffParser } from './tinkoffParser';

/**
 * Factory для создания парсеров разных банков
 */
export function createParser<T extends BankType>(
  bank: T
): BaseParser<T> {
  switch (bank) {
    case 'tinkoff':
      return new TinkoffParser() as unknown as BaseParser<T>;

    case 'sberbank':
      throw new Error('Парсер для Сбербанка еще не реализован');

    case 'alfa':
      throw new Error('Парсер для Альфа-Банка еще не реализован');

    case 'vtb':
      throw new Error('Парсер для ВТБ еще не реализован');

    default:
      throw new Error(`Неподдерживаемый банк: ${bank}`);
  }
}

