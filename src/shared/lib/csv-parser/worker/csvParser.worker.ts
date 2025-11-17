import { parseCsvString } from '../utils/csvUtils';
import { createParser } from './strategies/parserFactory';
import { filterTransfers } from '../utils/filters';
import { groupByCategory, calculateStatistics } from '../utils/statistics';
import {
  serializeTransaction,
  serializeStatistics,
} from '@/entities/transaction/model/serializedTypes';
import type {
  WorkerMessage,
  ParseResponse,
  ParseError,
} from '../types/worker.types';


self.onmessage = (event: MessageEvent<WorkerMessage>) => {
  try {
    console.log('=== WORKER: Получено сообщение ===', event.data);
    const { type, csv, bank, excludeTransfers } = event.data;

    if (type !== 'PARSE') {
      const error: ParseError = {
        type: 'ERROR',
        message: `Неизвестный тип сообщения: ${type}`,
      };
      self.postMessage(error);
      return;
    }

    console.log('=== WORKER: Начало парсинга ===');
    console.log('Банк:', bank);
    console.log('Исключить переводы:', excludeTransfers);
    console.log('Длина CSV:', csv?.length || 0);

    if (!csv || csv.trim() === '') {
      console.error('WORKER: CSV файл пуст');
      const error: ParseError = {
        type: 'ERROR',
        message: 'CSV файл пуст',
      };
      self.postMessage(error);
      return;
    }

    const computationStartTime = performance.now();

    console.log('WORKER: Парсинг CSV строки...');
    const rows = parseCsvString(csv, ';');
    console.log('WORKER: Распарсено строк:', rows.length);

    if (rows.length === 0) {
      console.error('WORKER: CSV файл не содержит данных');
      const error: ParseError = {
        type: 'ERROR',
        message: 'CSV файл не содержит данных',
      };
      self.postMessage(error);
      return;
    }

    const headers = rows[0];
    const dataRows = rows.slice(1);
    console.log('WORKER: Заголовки:', headers);
    console.log('WORKER: Строк данных:', dataRows.length);

    console.log('WORKER: Создание парсера для банка:', bank);
    const parser = createParser(bank);
    console.log('WORKER: Парсер создан');

    const transactions = [];
    const errors: string[] = [];

    console.log('WORKER: Начало парсинга транзакций...');
    for (let i = 0; i < dataRows.length; i++) {
      const row = dataRows[i];
      try {
        if (parser.validateRow(row, headers)) {
          const transaction = parser.parseRow(row, headers);
          transactions.push(transaction);
        } else {
          console.warn(`WORKER: Строка ${i + 2} не прошла валидацию`);
        }
      } catch (error) {
        const errorMsg = `Ошибка парсинга строки ${i + 2}: ${error instanceof Error ? error.message : String(error)}`;
        errors.push(errorMsg);
        console.error('WORKER:', errorMsg);
      }
    }
    console.log('WORKER: Парсинг завершен. Транзакций:', transactions.length);

    console.log('=== СЫРЫЕ ТРАНЗАКЦИИ (после парсинга) ===');
    console.log('Количество транзакций:', transactions.length);
    console.log('Транзакции:', transactions);

    if (errors.length > 0) {
      console.warn('Ошибки при парсинге:', errors);
    }

    const filteredTransactions = filterTransfers(
      transactions,
      excludeTransfers,
      bank
    );

    console.log('=== ОТФИЛЬТРОВАННЫЕ ТРАНЗАКЦИИ (после excludeTransfers) ===');
    console.log('Исключить переводы:', excludeTransfers);
    console.log('Количество транзакций до фильтрации:', transactions.length);
    console.log('Количество транзакций после фильтрации:', filteredTransactions.length);
    console.log('Отфильтрованные транзакции:', filteredTransactions);

    const categoryGroups = groupByCategory(filteredTransactions);

    console.log('=== ГРУППИРОВКА ПО КАТЕГОРИЯМ ===');
    console.log('Количество категорий:', categoryGroups.length);
    console.log('Группировка:', categoryGroups);

    const statistics = calculateStatistics(filteredTransactions);

    console.log('=== ОБЩАЯ СТАТИСТИКА ===');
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

    const serializedTransactions = transactions.map(serializeTransaction);
    const serializedFilteredTransactions = filteredTransactions.map(serializeTransaction);
    const serializedStatistics = serializeStatistics(statistics);

    const computationEndTime = performance.now();
    const executionTime = Math.round((computationEndTime - computationStartTime) * 100) / 100;
    
    console.log('WORKER: Время вычислений:', executionTime, 'мс');

    const response: ParseResponse = {
      type: 'SUCCESS',
      transactions: serializedTransactions,
      filteredTransactions: serializedFilteredTransactions,
      categoryGroups,
      statistics: serializedStatistics,
      executionTime,
    };

    self.postMessage(response);
  } catch (error) {
    const errorResponse: ParseError = {
      type: 'ERROR',
      message:
        error instanceof Error
          ? error.message
          : `Неизвестная ошибка: ${String(error)}`,
    };
    self.postMessage(errorResponse);
  }
};

