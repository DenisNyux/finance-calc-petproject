import { type HTMLAttributes, type ReactNode, forwardRef } from 'react';
import clsx, { type ClassValue } from 'clsx';
import styles from './Table.module.css';

interface TableProps extends Omit<HTMLAttributes<HTMLTableElement>, 'className'> {
  children: ReactNode;
  className?: ClassValue;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  focusable?: boolean;
}

export const Table = forwardRef<HTMLTableElement, TableProps>(({
  children,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  focusable = true,
  ...props
}, ref) => {
  return (
    <table
      ref={ref}
      className={clsx(styles.table, className)}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      tabIndex={focusable ? 0 : undefined}
      {...props}
    >
      {children}
    </table>
  );
});

Table.displayName = 'Table';

