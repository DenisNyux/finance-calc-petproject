import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CategoryGroup } from '@/entities/transaction';
import type {
  SerializedTransaction,
  SerializedStatistics,
} from '@/entities/transaction/model/serializedTypes';

interface StatisticsState {
  rawTransactions: SerializedTransaction[];
  filteredTransactions: SerializedTransaction[];
  categoryGroups: CategoryGroup[];
  statistics: SerializedStatistics;
  isLoading: boolean;
  error: string | null;
  csvContent: string | null; // Сохраненное содержимое CSV файла
  executionTimeWorker: number | null; // Время выполнения с worker (мс) - включает накладные расходы
  executionTimeWorkerComputation: number | null; // Время вычислений внутри worker (мс) - только вычисления
  executionTimeSync: number | null; // Время выполнения без worker (мс)
}

const initialStatistics: SerializedStatistics = {
  totalIncome: 0,
  totalExpense: 0,
  difference: 0,
  incomeCount: 0,
  expenseCount: 0,
  period: {
    minDate: null,
    maxDate: null,
  },
};

const initialState: StatisticsState = {
  rawTransactions: [],
  filteredTransactions: [],
  categoryGroups: [],
  statistics: initialStatistics,
  isLoading: false,
  error: null,
  csvContent: null,
  executionTimeWorker: null,
  executionTimeWorkerComputation: null,
  executionTimeSync: null,
};

const statisticsSlice = createSlice({
  name: 'statistics',
  initialState,
  reducers: {
    setTransactions: (state, action: PayloadAction<SerializedTransaction[]>) => {
      state.rawTransactions = action.payload;
    },
    setFiltered: (state, action: PayloadAction<SerializedTransaction[]>) => {
      state.filteredTransactions = action.payload;
    },
    setCategoryGroups: (state, action: PayloadAction<CategoryGroup[]>) => {
      state.categoryGroups = action.payload;
    },
    setStatistics: (state, action: PayloadAction<SerializedStatistics>) => {
      state.statistics = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setCsvContent: (state, action: PayloadAction<string | null>) => {
      state.csvContent = action.payload;
    },
    setExecutionTimeWorker: (state, action: PayloadAction<number | null>) => {
      state.executionTimeWorker = action.payload;
    },
    setExecutionTimeSync: (state, action: PayloadAction<number | null>) => {
      state.executionTimeSync = action.payload;
    },
    setExecutionTimeWorkerComputation: (state, action: PayloadAction<number | null>) => {
      state.executionTimeWorkerComputation = action.payload;
    },
    reset: (state) => {
      state.rawTransactions = [];
      state.filteredTransactions = [];
      state.categoryGroups = [];
      state.statistics = initialStatistics;
      state.isLoading = false;
      state.error = null;
      state.csvContent = null;
      state.executionTimeWorker = null;
      state.executionTimeWorkerComputation = null;
      state.executionTimeSync = null;
    },
  },
});

export const {
  setTransactions,
  setFiltered,
  setCategoryGroups,
  setStatistics,
  setLoading,
  setError,
  setCsvContent,
  setExecutionTimeWorker,
  setExecutionTimeWorkerComputation,
  setExecutionTimeSync,
  reset,
} = statisticsSlice.actions;

export default statisticsSlice.reducer;

