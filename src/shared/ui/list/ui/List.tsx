import { type HTMLAttributes, type ReactNode } from 'react';
import clsx, { type ClassValue } from 'clsx';
import styles from './List.module.css';

interface ListProps extends Omit<HTMLAttributes<HTMLOListElement | HTMLUListElement>, 'className'> {
  children: ReactNode;
  className?: ClassValue;
  as?: 'ol' | 'ul';
  variant?: 'ordered' | 'unordered';
}

export const List = ({
  children,
  className,
  as,
  variant = 'unordered',
  ...props
}: ListProps) => {
  const Component = as || (variant === 'ordered' ? 'ol' : 'ul');

  return (
    <Component
      className={clsx(styles.list, variant === 'ordered' && styles.ordered, variant === 'unordered' && styles.unordered, className)}
      {...props}
    >
      {children}
    </Component>
  );
};

