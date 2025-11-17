import { Box, Heading, Text } from '@/shared/ui';
import { useSelector } from 'react-redux';
import { GeneralStatistics } from '@/features/general-statistics';
import { CategoryStatistics } from '@/features/category-statistics';
import { ACCESSIBILITY_LABELS } from '@/entities/accessibility';
import type { RootState } from '@/shared/config/store';

export const Statistics = () => {
  const filteredTransactions = useSelector(
    (state: RootState) => state.statistics.filteredTransactions
  );
  const executionTimeWorker = useSelector(
    (state: RootState) => state.statistics.executionTimeWorker
  );
  const executionTimeWorkerComputation = useSelector(
    (state: RootState) => state.statistics.executionTimeWorkerComputation
  );
  const executionTimeSync = useSelector(
    (state: RootState) => state.statistics.executionTimeSync
  );

  // Не показываем компонент, если нет данных
  if (filteredTransactions.length === 0) {
    return null;
  }

  const headingId = 'statistics-heading';

  // Формирование строки с временем выполнения
  const formatExecutionTime = (): string | null => {
    const parts: string[] = [];
    
    if (executionTimeWorker !== null) {
      if (executionTimeWorkerComputation !== null) {
        parts.push(
          `${executionTimeWorker.toFixed(2)} мс (с worker, общее) / ${executionTimeWorkerComputation.toFixed(2)} мс (вычисления)`
        );
      } else {
        parts.push(`${executionTimeWorker.toFixed(2)} мс (с worker)`);
      }
    }
    
    if (executionTimeSync !== null) {
      parts.push(`${executionTimeSync.toFixed(2)} мс (без worker)`);
    }
    
    if (parts.length === 0) {
      return null;
    }
    
    return `Время выполнения: ${parts.join(' / ')}`;
  };

  const executionTimeText = formatExecutionTime();

  return (
    <Box
      as="section"
      role="region"
      aria-label={ACCESSIBILITY_LABELS.homePage.statisticsSectionLabel}
      direction="column"
      spacing="large"
      aria-live="polite"
      aria-atomic="true"
    >
      <Heading level={2} size="xl" id={headingId} focusable={false}>
        Статистика
      </Heading>
      {executionTimeText && (
        <Text
          as="div"
          style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}
          aria-label={ACCESSIBILITY_LABELS.statistics.executionTimeLabel}
          focusable={false}
        >
          {executionTimeText}
        </Text>
      )}
      <GeneralStatistics />
      <CategoryStatistics />
    </Box>
  );
};

