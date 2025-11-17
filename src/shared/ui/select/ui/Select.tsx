import { type SelectHTMLAttributes, type ReactNode } from 'react';
import clsx, { type ClassValue } from 'clsx';
import styles from './Select.module.css';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'className'> {
  options: SelectOption[];
  className?: ClassValue;
  'aria-label'?: string;
  'aria-describedby'?: string;
  label?: ReactNode;
}

export const Select = ({
  options,
  className,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  label,
  id,
  ...props
}: SelectProps) => {
  const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
  const labelId = label ? `${selectId}-label` : undefined;

  return (
    <div className={styles.selectWrapper}>
      {label && (
        <label htmlFor={selectId} id={labelId} className={styles.label}>
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={clsx(styles.select, className)}
        aria-label={ariaLabel || (label ? undefined : 'Выберите опцию')}
        aria-describedby={ariaDescribedBy}
        aria-labelledby={label ? labelId : undefined}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

