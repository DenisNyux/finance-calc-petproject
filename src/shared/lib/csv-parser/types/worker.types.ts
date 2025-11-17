import type {
  Transaction,
  CategoryGroup,
  Statistics,
  BankType,
} from '@/entities/transaction';
import type {
  SerializedTransaction,
  SerializedStatistics,
} from '@/entities/transaction/model/serializedTypes';

/**
 * Запрос на парсинг CSV
 */
export interface ParseRequest {
  type: 'PARSE';
  csv: string;
  bank: BankType;
  excludeTransfers: boolean;
}

/**
 * Успешный ответ от worker
 * Транзакции и статистика сериализованы (даты как ISO строки)
 */
export interface ParseResponse {
  type: 'SUCCESS';
  transactions: SerializedTransaction[];
  filteredTransactions: SerializedTransaction[];
  categoryGroups: CategoryGroup[];
  statistics: SerializedStatistics;
  executionTime: number; // Время вычислений внутри worker (мс)
}

/**
 * Ошибка от worker
 */
export interface ParseError {
  type: 'ERROR';
  message: string;
}

/**
 * Тип сообщения от main thread к worker
 */
export type WorkerMessage = ParseRequest;

/**
 * Тип сообщения от worker к main thread
 */
export type WorkerResponse = ParseResponse | ParseError;

