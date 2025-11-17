import { parseCsvString } from './csvUtils';
import { createParser } from '../worker/strategies/parserFactory';
import { filterTransfers } from './filters';
import { groupByCategory, calculateStatistics } from './statistics';
import {
  serializeTransaction,
  serializeStatistics,
} from '@/entities/transaction/model/serializedTypes';
import type { BankType } from '@/entities/transaction';
import type { ParseResponse, ParseError } from '../types/worker.types';

/**
 * Синхронный парсинг CSV файла (без использования Web Worker)
 * Выполняется в основном потоке, блокируя UI
 */
export async function parseCsvSync(
  csv: string,
  bank: BankType,
  excludeTransfers: boolean
): Promise<ParseResponse> {
  try {
    console.log('=== SYNC PARSER: Начало парсинга ===');
    console.log('Банк:', bank);
    console.log('Исключить переводы:', excludeTransfers);
    console.log('Длина CSV:', csv?.length || 0);

    // Валидация входных данных
    if (!csv || csv.trim() === '') {
      console.error('SYNC PARSER: CSV файл пуст');
      const error: ParseError = {
        type: 'ERROR',
        message: 'CSV файл пуст',
      };
      throw new Error(error.message);
    }

    // Начало измерения времени вычислений
    const computationStartTime = performance.now();

    // Парсинг CSV строки
    console.log('SYNC PARSER: Парсинг CSV строки...');
    const rows = parseCsvString(csv, ';');
    console.log('SYNC PARSER: Распарсено строк:', rows.length);

    if (rows.length === 0) {
      console.error('SYNC PARSER: CSV файл не содержит данных');
      const error: ParseError = {
        type: 'ERROR',
        message: 'CSV файл не содержит данных',
      };
      throw new Error(error.message);
    }

    // Первая строка - заголовки
    const headers = rows[0];
    const dataRows = rows.slice(1);
    console.log('SYNC PARSER: Заголовки:', headers);
    console.log('SYNC PARSER: Строк данных:', dataRows.length);

    // Создание парсера
    console.log('SYNC PARSER: Создание парсера для банка:', bank);
    const parser = createParser(bank);
    console.log('SYNC PARSER: Парсер создан');

    // Парсинг транзакций
    const transactions = [];
    const errors: string[] = [];

    console.log('SYNC PARSER: Начало парсинга транзакций...');
    for (let i = 0; i < dataRows.length; i++) {
      const row = dataRows[i];
      try {
        if (parser.validateRow(row, headers)) {
          const transaction = parser.parseRow(row, headers);
          transactions.push(transaction);
        } else {
          console.warn(`SYNC PARSER: Строка ${i + 2} не прошла валидацию`);
        }
      } catch (error) {
        const errorMsg = `Ошибка парсинга строки ${i + 2}: ${error instanceof Error ? error.message : String(error)}`;
        errors.push(errorMsg);
        console.error('SYNC PARSER:', errorMsg);
      }
    }
    console.log('SYNC PARSER: Парсинг завершен. Транзакций:', transactions.length);

    // Вывод сырых транзакций в console.log
    console.log('=== СЫРЫЕ ТРАНЗАКЦИИ (после парсинга, синхронно) ===');
    console.log('Количество транзакций:', transactions.length);
    console.log('Транзакции:', transactions);

    if (errors.length > 0) {
      console.warn('Ошибки при парсинге:', errors);
    }

    // Фильтрация переводов
    const filteredTransactions = filterTransfers(
      transactions,
      excludeTransfers,
      bank
    );

    // Вывод отфильтрованных транзакций в console.log
    console.log('=== ОТФИЛЬТРОВАННЫЕ ТРАНЗАКЦИИ (после excludeTransfers, синхронно) ===');
    console.log('Исключить переводы:', excludeTransfers);
    console.log('Количество транзакций до фильтрации:', transactions.length);
    console.log('Количество транзакций после фильтрации:', filteredTransactions.length);
    console.log('Отфильтрованные транзакции:', filteredTransactions);

    // Группировка по категориям
    const categoryGroups = groupByCategory(filteredTransactions);

    // Вывод группировки по категориям в console.log
    console.log('=== ГРУППИРОВКА ПО КАТЕГОРИЯМ (синхронно) ===');
    console.log('Количество категорий:', categoryGroups.length);
    console.log('Группировка:', categoryGroups);

    // Расчет статистики
    const statistics = calculateStatistics(filteredTransactions);

    // Вывод общей статистики в console.log
    console.log('=== ОБЩАЯ СТАТИСТИКА (синхронно) ===');
    console.log('Общая сумма доходов:', statistics.totalIncome);
    console.log('Общая сумма расходов:', statistics.totalExpense);
    console.log('Разница (доходы - расходы):', statistics.difference);
    console.log('Количество доходных транзакций:', statistics.incomeCount);
    console.log('Количество расходных транзакций:', statistics.expenseCount);
    console.log('Период:', {
      minDate: statistics.period.minDate?.toISOString() || null,
      maxDate: statistics.period.maxDate?.toISOString() || null,
    });
    console.log('Полная статистика:', statistics);

    // Сериализация транзакций и статистики
    const serializedTransactions = transactions.map(serializeTransaction);
    const serializedFilteredTransactions = filteredTransactions.map(serializeTransaction);
    const serializedStatistics = serializeStatistics(statistics);

    // Конец измерения времени вычислений
    const computationEndTime = performance.now();
    const executionTime = Math.round((computationEndTime - computationStartTime) * 100) / 100;
    
    console.log('SYNC PARSER: Время вычислений:', executionTime, 'мс');

    // Возврат результата
    const response: ParseResponse = {
      type: 'SUCCESS',
      transactions: serializedTransactions,
      filteredTransactions: serializedFilteredTransactions,
      categoryGroups,
      statistics: serializedStatistics,
      executionTime,
    };

    return response;
  } catch (error) {
    const errorResponse: ParseError = {
      type: 'ERROR',
      message:
        error instanceof Error
          ? error.message
          : `Неизвестная ошибка: ${String(error)}`,
    };
    throw new Error(errorResponse.message);
  }
}

