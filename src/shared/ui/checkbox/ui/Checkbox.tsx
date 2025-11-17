import { type InputHTMLAttributes, type ReactNode } from 'react';
import clsx, { type ClassValue } from 'clsx';
import styles from './Checkbox.module.css';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'> {
  label?: ReactNode;
  className?: ClassValue;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

export const Checkbox = ({
  label,
  className,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  id,
  checked,
  ...props
}: CheckboxProps) => {
  const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;
  const labelId = label ? `${checkboxId}-label` : undefined;

  return (
    <div className={clsx(styles.checkboxWrapper, className)}>
      <input
        type="checkbox"
        id={checkboxId}
        className={styles.checkbox}
        aria-label={ariaLabel || (label ? undefined : 'Чекбокс')}
        aria-describedby={ariaDescribedBy}
        aria-labelledby={label ? labelId : undefined}
        checked={checked}
        {...props}
      />
      {label && (
        <label htmlFor={checkboxId} id={labelId} className={styles.label}>
          {label}
        </label>
      )}
    </div>
  );
};

