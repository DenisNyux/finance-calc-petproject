import { BaseParser } from './baseParser';
import type { TinkoffTransaction } from '@/entities/transaction';
import { parseNumber, parseDate } from '../../utils/csvUtils';

/**
 * Парсер для CSV файлов Тинькофф
 */
export class TinkoffParser extends BaseParser<'tinkoff'> {
  protected readonly bank = 'tinkoff' as const;
  protected readonly delimiter = ';';

  parseRow(row: string[], headers: string[]): TinkoffTransaction {
    const operationDateStr = this.getValue(row, headers, 'Дата операции');
    const paymentDateStr = this.getValue(row, headers, 'Дата платежа');
    const amountStr = this.getValue(row, headers, 'Сумма операции');
    const currency = this.getValue(row, headers, 'Валюта операции');
    const category = this.getValue(row, headers, 'Категория');
    const description = this.getValue(row, headers, 'Описание');
    const cardNumber = this.getValue(row, headers, 'Номер карты');
    const status = this.getValue(row, headers, 'Статус');
    const mcc = this.getValue(row, headers, 'MCC');
    const cashbackStr = this.getValue(row, headers, 'Кэшбэк');
    const bonusesStr = this.getValue(row, headers, 'Бонусы (включая кэшбэк)');

    const operationDate = parseDate(operationDateStr);
    const paymentDate = paymentDateStr ? parseDate(paymentDateStr) : null;
    const amount = parseNumber(amountStr);
    const cashback = cashbackStr ? parseNumber(cashbackStr) : null;
    const bonuses = bonusesStr ? parseNumber(bonusesStr) : null;

    if (!operationDate) {
      throw new Error(
        `Не удалось распарсить дату операции: ${operationDateStr}`
      );
    }

    return {
      bank: 'tinkoff',
      date: operationDate,
      operationDate,
      paymentDate,
      amount,
      currency,
      category,
      description,
      cardNumber: cardNumber || null,
      status,
      mcc: mcc || null,
      cashback,
      bonuses,
    };
  }

  validateRow(row: string[], headers: string[]): boolean {
    // Минимальная валидация: должны быть основные поля
    const operationDateIndex = this.findColumnIndex(headers, 'Дата операции');
    const amountIndex = this.findColumnIndex(headers, 'Сумма операции');
    const categoryIndex = this.findColumnIndex(headers, 'Категория');

    const hasOperationDate = operationDateIndex >= 0;
    const hasAmount = amountIndex >= 0;
    const hasCategory = categoryIndex >= 0;
    const hasData = row.length > 0;

    if (!hasOperationDate) {
      console.warn('TinkoffParser: Не найдена колонка "Дата операции". Заголовки:', headers);
    }
    if (!hasAmount) {
      console.warn('TinkoffParser: Не найдена колонка "Сумма операции". Заголовки:', headers);
    }
    if (!hasCategory) {
      console.warn('TinkoffParser: Не найдена колонка "Категория". Заголовки:', headers);
    }
    if (!hasData) {
      console.warn('TinkoffParser: Строка пуста');
    }

    return hasOperationDate && hasAmount && hasCategory && hasData;
  }

  getAmount(row: string[], headers: string[]): number {
    const amountStr = this.getValue(row, headers, 'Сумма операции');
    return parseNumber(amountStr);
  }

  isTransfer(row: string[], headers: string[]): boolean {
    const category = this.getValue(row, headers, 'Категория');
    const description = this.getValue(row, headers, 'Описание');

    return (
      category === 'Переводы' ||
      description.includes('Между своими счетами')
    );
  }
}

