import { Box, Heading, Paragraph, Text, List, ListItem } from '@/shared/ui';
import { useSelector } from 'react-redux';
import { deserializeStatistics } from '@/entities/transaction/model/serializedTypes';
import { ACCESSIBILITY_LABELS } from '@/entities/accessibility';
import type { RootState } from '@/shared/config/store';

export const GeneralStatistics = () => {
  const serializedStatistics = useSelector(
    (state: RootState) => state.statistics.statistics
  );

  // Десериализуем статистику для использования
  const statistics = deserializeStatistics(serializedStatistics);
  const headingId = 'general-statistics-heading';

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const formatDate = (date: Date | null): string => {
    if (!date) return '—';
    return new Intl.DateTimeFormat('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(date);
  };

  return (
    <Box
      as="section"
      direction="column"
      spacing="medium"
      role="region"
      aria-label={ACCESSIBILITY_LABELS.generalStatistics.regionLabel}
    >
      <Heading level={3} size="lg" id={headingId} focusable={false}>
        Общие показатели
      </Heading>
      <List variant="unordered" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        <ListItem>
          <Paragraph>
            <Text bold>Общая сумма доходов:</Text>{' '}
            {formatCurrency(statistics.totalIncome)}
          </Paragraph>
        </ListItem>
        <ListItem>
          <Paragraph>
            <Text bold>Общая сумма расходов:</Text>{' '}
            {formatCurrency(statistics.totalExpense)}
          </Paragraph>
        </ListItem>
        <ListItem>
          <Paragraph>
            <Text bold>Разница:</Text>{' '}
            <Text
              style={{
                color:
                  statistics.difference >= 0
                    ? 'var(--color-primary)'
                    : 'var(--filedrop-error-text)',
              }}
            >
              {formatCurrency(statistics.difference)}
            </Text>
          </Paragraph>
        </ListItem>
        <ListItem>
          <Paragraph>
            <Text bold>Количество доходных транзакций:</Text>{' '}
            {statistics.incomeCount}
          </Paragraph>
        </ListItem>
        <ListItem>
          <Paragraph>
            <Text bold>Количество расходных транзакций:</Text>{' '}
            {statistics.expenseCount}
          </Paragraph>
        </ListItem>
        <ListItem>
          <Paragraph>
            <Text bold>Период:</Text>{' '}
            {formatDate(statistics.period.minDate)} —{' '}
            {formatDate(statistics.period.maxDate)}
          </Paragraph>
        </ListItem>
      </List>
    </Box>
  );
};

