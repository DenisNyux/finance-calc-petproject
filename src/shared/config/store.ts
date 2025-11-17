import { configureStore } from '@reduxjs/toolkit';
import themeReducer from '../lib/theme/themeSlice';
import parsingSettingsReducer from '@/entities/parsing-settings/model/parsingSettingsSlice';
import statisticsReducer from '@/features/csv-statistics/model/statisticsSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    parsingSettings: parsingSettingsReducer,
    statistics: statisticsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Игнорируем пути с датами (они уже сериализованы как строки)
        ignoredActions: ['statistics/setTransactions', 'statistics/setFiltered', 'statistics/setStatistics'],
        ignoredPaths: ['statistics.rawTransactions', 'statistics.filteredTransactions', 'statistics.statistics.period'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

