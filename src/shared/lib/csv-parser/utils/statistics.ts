import type {
  Transaction,
  CategoryGroup,
  Statistics,
} from '@/entities/transaction';

/**
 * Группировка транзакций по категориям
 */
export function groupByCategory(
  transactions: Transaction[]
): CategoryGroup[] {
  const categoryMap = new Map<string, CategoryGroup>();

  transactions.forEach((transaction) => {
    const category = transaction.category || 'Без категории';

    if (!categoryMap.has(category)) {
      categoryMap.set(category, {
        category,
        transactionCount: 0,
        totalIncome: 0,
        totalExpense: 0,
      });
    }

    const group = categoryMap.get(category)!;
    group.transactionCount++;

    if (transaction.amount > 0) {
      group.totalIncome += transaction.amount;
    } else {
      group.totalExpense += Math.abs(transaction.amount);
    }
  });

  // Сортировка по сумме расходов (по убыванию)
  return Array.from(categoryMap.values()).sort(
    (a, b) => b.totalExpense - a.totalExpense
  );
}

/**
 * Расчет общей статистики
 */
export function calculateStatistics(
  transactions: Transaction[]
): Statistics {
  if (transactions.length === 0) {
    return {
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
  }

  let totalIncome = 0;
  let totalExpense = 0;
  let incomeCount = 0;
  let expenseCount = 0;
  let minDate: Date | null = null;
  let maxDate: Date | null = null;

  transactions.forEach((transaction) => {
    if (transaction.amount > 0) {
      totalIncome += transaction.amount;
      incomeCount++;
    } else {
      totalExpense += Math.abs(transaction.amount);
      expenseCount++;
    }

    const date = transaction.date;
    if (date) {
      if (!minDate || date < minDate) {
        minDate = date;
      }
      if (!maxDate || date > maxDate) {
        maxDate = date;
      }
    }
  });

  return {
    totalIncome,
    totalExpense,
    difference: totalIncome - totalExpense,
    incomeCount,
    expenseCount,
    period: {
      minDate,
      maxDate,
    },
  };
}

