import { type HTMLAttributes, type ReactNode } from 'react';
import clsx, { type ClassValue } from 'clsx';
import styles from './Main.module.css';

interface MainProps extends Omit<HTMLAttributes<HTMLElement>, 'className'> {
  className?: ClassValue;
  children: ReactNode;
  role?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

export const Main = ({
  children,
  className,
  role,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...props
}: MainProps) => {
  return (
    <main
      className={clsx(styles.main, className)}
      role={role}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      {...props}
    >
      {children}
    </main>
  );
};

