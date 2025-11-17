import { Box, Heading, Table } from '@/shared/ui';
import { useSelector } from 'react-redux';
import { useEffect, useRef } from 'react';
import { ACCESSIBILITY_LABELS } from '@/entities/accessibility';
import type { RootState } from '@/shared/config/store';

export const CategoryStatistics = () => {
  const categoryGroups = useSelector(
    (state: RootState) => state.statistics.categoryGroups
  );
  const tableRef = useRef<HTMLTableElement>(null);

  if (categoryGroups.length === 0) {
    return null;
  }

  const headingId = 'category-statistics-heading';
  const tableId = 'category-statistics-table';

  // Обработка навигации по таблице с клавиатуры
  useEffect(() => {
    const table = tableRef.current;
    if (!table) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (!table.contains(target)) return;

      // Проверяем, что фокус на ячейке таблицы
      if (target.tagName !== 'TH' && target.tagName !== 'TD') return;

      const currentCell = target as HTMLTableCellElement;
      const currentRow = currentCell.parentElement as HTMLTableRowElement;
      if (!currentRow) return;

      let nextCell: HTMLTableCellElement | null = null;

      switch (e.key) {
        case 'ArrowRight':
          e.preventDefault();
          nextCell = currentCell.nextElementSibling as HTMLTableCellElement;
          if (!nextCell && currentRow.nextElementSibling) {
            const nextRow = currentRow.nextElementSibling as HTMLTableRowElement;
            nextCell = nextRow.querySelector('th, td') as HTMLTableCellElement;
          }
          break;
        case 'ArrowLeft':
          e.preventDefault();
          nextCell = currentCell.previousElementSibling as HTMLTableCellElement;
          if (!nextCell && currentRow.previousElementSibling) {
            const prevRow = currentRow.previousElementSibling as HTMLTableRowElement;
            const cells = prevRow.querySelectorAll('th, td');
            nextCell = cells[cells.length - 1] as HTMLTableCellElement;
          }
          break;
        case 'ArrowDown':
          e.preventDefault();
          if (currentRow.nextElementSibling) {
            const nextRow = currentRow.nextElementSibling as HTMLTableRowElement;
            const cellIndex = Array.from(currentRow.children).indexOf(currentCell);
            nextCell = nextRow.children[cellIndex] as HTMLTableCellElement;
          }
          break;
        case 'ArrowUp':
          e.preventDefault();
          if (currentRow.previousElementSibling) {
            const prevRow = currentRow.previousElementSibling as HTMLTableRowElement;
            const cellIndex = Array.from(currentRow.children).indexOf(currentCell);
            nextCell = prevRow.children[cellIndex] as HTMLTableCellElement;
          }
          break;
        case 'Home':
          e.preventDefault();
          if (e.ctrlKey || e.metaKey) {
            // Переход к первой ячейке таблицы
            nextCell = table.querySelector('th, td') as HTMLTableCellElement;
          } else {
            // Переход к первой ячейке строки
            nextCell = currentRow.querySelector('th, td') as HTMLTableCellElement;
          }
          break;
        case 'End':
          e.preventDefault();
          if (e.ctrlKey || e.metaKey) {
            // Переход к последней ячейке таблицы
            const allCells = table.querySelectorAll('th, td');
            nextCell = allCells[allCells.length - 1] as HTMLTableCellElement;
          } else {
            // Переход к последней ячейке строки
            const cells = currentRow.querySelectorAll('th, td');
            nextCell = cells[cells.length - 1] as HTMLTableCellElement;
          }
          break;
      }

      if (nextCell && nextCell.tabIndex !== undefined) {
        nextCell.focus();
      }
    };

    table.addEventListener('keydown', handleKeyDown);
    return () => {
      table.removeEventListener('keydown', handleKeyDown);
    };
  }, [categoryGroups.length]);

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <Box
      as="section"
      direction="column"
      spacing="medium"
      role="region"
      aria-labelledby={headingId}
      aria-label={ACCESSIBILITY_LABELS.categoryStatistics.regionLabel}
    >
      <Heading level={3} size="lg" id={headingId}>
        По категориям
      </Heading>
      <Table
        ref={tableRef}
        id={tableId}
        aria-labelledby={headingId}
        aria-label={ACCESSIBILITY_LABELS.categoryStatistics.tableLabel}
      >
        <caption className="visually-hidden">
          {ACCESSIBILITY_LABELS.categoryStatistics.tableLabel}
        </caption>
        <thead>
          <tr>
            <th 
              scope="col" 
              id={`${tableId}-header-category`} 
              aria-colindex={1} 
              tabIndex={0}
              style={{ textAlign: 'left' }}
            >
              Категория
            </th>
            <th 
              scope="col" 
              id={`${tableId}-header-count`} 
              aria-colindex={2} 
              tabIndex={0}
              style={{ textAlign: 'right' }}
            >
              Количество
            </th>
            <th 
              scope="col" 
              id={`${tableId}-header-income`} 
              aria-colindex={3} 
              tabIndex={0}
              style={{ textAlign: 'right' }}
            >
              Доходы
            </th>
            <th 
              scope="col" 
              id={`${tableId}-header-expense`} 
              aria-colindex={4} 
              tabIndex={0}
              style={{ textAlign: 'right' }}
            >
              Расходы
            </th>
          </tr>
        </thead>
        <tbody>
          {categoryGroups.map((group, rowIndex) => {
            const rowId = `${tableId}-row-${rowIndex}`;
            const categoryCellId = `${rowId}-category`;
            const countCellId = `${rowId}-count`;
            const incomeCellId = `${rowId}-income`;
            const expenseCellId = `${rowId}-expense`;
            
            return (
              <tr key={group.category} aria-rowindex={rowIndex + 2}>
                <td 
                  id={categoryCellId}
                  headers={`${tableId}-header-category`}
                  aria-colindex={1}
                  tabIndex={0}
                  aria-label={`Категория ${group.category}`}
                >
                  <span aria-hidden="true">{group.category}</span>
                </td>
                <td 
                  id={countCellId}
                  headers={`${tableId}-header-count`}
                  aria-colindex={2}
                  tabIndex={0}
                  style={{ textAlign: 'right' }}
                  aria-label={`Количество транзакций в категории ${group.category} ${group.transactionCount}`}
                >
                  <span aria-hidden="true">{group.transactionCount}</span>
                </td>
                <td 
                  id={incomeCellId}
                  headers={`${tableId}-header-income`}
                  aria-colindex={3}
                  tabIndex={0}
                  style={{ textAlign: 'right', color: 'var(--color-primary)' }}
                  aria-label={`Доходы по категории ${group.category} ${formatCurrency(group.totalIncome)}`}
                >
                  <span aria-hidden="true">{formatCurrency(group.totalIncome)}</span>
                </td>
                <td 
                  id={expenseCellId}
                  headers={`${tableId}-header-expense`}
                  aria-colindex={4}
                  tabIndex={0}
                  style={{ textAlign: 'right', color: 'var(--filedrop-error-text)' }}
                  aria-label={`Расходы по категории ${group.category} ${formatCurrency(group.totalExpense)}`}
                >
                  <span aria-hidden="true">{formatCurrency(group.totalExpense)}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </Box>
  );
};

