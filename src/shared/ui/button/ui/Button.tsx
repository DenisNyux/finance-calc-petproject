import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import clsx, { type ClassValue } from 'clsx';
import styles from './Button.module.css';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'aria-busy'> {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: ClassValue;
  loading?: boolean;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

export const Button = ({
  children,
  variant = 'primary',
  className,
  loading = false,
  disabled,
  type = 'button',
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  ...props
}: ButtonProps) => {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      className={clsx(
        styles.button,
        styles[variant],
        loading && styles.loading,
        className
      )}
      disabled={isDisabled}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      aria-busy={loading}
      {...props}
    >
      {loading && (
        <span className={styles.loader} aria-hidden="true">
          <span className={styles.loaderSpinner} />
        </span>
      )}
      <span className={loading ? styles.hidden : undefined}>{children}</span>
    </button>
  );
};

