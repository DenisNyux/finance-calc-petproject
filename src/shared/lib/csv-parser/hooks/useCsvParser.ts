import { useRef, useCallback, useState } from 'react';
import CsvParserWorker from '../worker/csvParser.worker?worker';
import type {
  WorkerMessage,
  WorkerResponse,
  ParseResponse,
} from '../types/worker.types';
import type { BankType } from '@/entities/transaction';

interface UseCsvParserReturn {
  parseFile: (
    csv: string,
    bank: BankType,
    excludeTransfers: boolean
  ) => Promise<ParseResponse>;
  isLoading: boolean;
  error: string | null;
}

// Хук для работы с CSV парсером через web worker
export function useCsvParser(): UseCsvParserReturn {
  const workerRef = useRef<Worker | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parseFile = useCallback(
    (
      csv: string,
      bank: BankType,
      excludeTransfers: boolean
    ): Promise<ParseResponse> => {
      return new Promise((resolve, reject) => {
        if (!workerRef.current) {
          workerRef.current = new CsvParserWorker();
        }

        const worker = workerRef.current;
        setIsLoading(true);
        setError(null);

        const handleMessage = (event: MessageEvent<WorkerResponse>) => {
          console.log('=== MAIN THREAD: Получен ответ от worker ===', event.data);
          const response = event.data;

          if (response.type === 'SUCCESS') {
            console.log('=== MAIN THREAD: Успешный ответ ===', {
              transactionsCount: response.transactions.length,
              filteredCount: response.filteredTransactions.length,
              categoriesCount: response.categoryGroups.length,
            });
            setIsLoading(false);
            worker.removeEventListener('message', handleMessage);
            worker.removeEventListener('error', handleError);
            resolve(response);
          } else if (response.type === 'ERROR') {
            console.error('=== MAIN THREAD: Ошибка от worker ===', response.message);
            setIsLoading(false);
            setError(response.message);
            worker.removeEventListener('message', handleMessage);
            worker.removeEventListener('error', handleError);
            reject(new Error(response.message));
          }
        };

        const handleError = (error: ErrorEvent) => {
          console.error('=== MAIN THREAD: Ошибка worker ===', error);
          setIsLoading(false);
          const errorMessage = error.message || 'Ошибка при работе worker';
          setError(errorMessage);
          worker.removeEventListener('message', handleMessage);
          worker.removeEventListener('error', handleError);
          reject(new Error(errorMessage));
        };

        worker.addEventListener('message', handleMessage);
        worker.addEventListener('error', handleError);

        const message: WorkerMessage = {
          type: 'PARSE',
          csv,
          bank,
          excludeTransfers,
        };

        console.log('=== MAIN THREAD: Отправка сообщения в worker ===', {
          type: message.type,
          bank: message.bank,
          excludeTransfers: message.excludeTransfers,
          csvLength: message.csv.length,
        });

        worker.postMessage(message);
      });
    },
    []
  );

  return {
    parseFile,
    isLoading,
    error,
  };
}

