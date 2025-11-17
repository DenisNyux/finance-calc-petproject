import { type HTMLAttributes, type ReactNode } from 'react';
import clsx, { type ClassValue } from 'clsx';
import styles from './VisuallyHidden.module.css';

interface VisuallyHiddenProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  children: ReactNode;
  className?: ClassValue;
  as?: 'div' | 'span';
}

export const VisuallyHidden = ({
  children,
  className,
  as: Component = 'div',
  ...props
}: VisuallyHiddenProps) => {
  return (
    <Component className={clsx(styles.visuallyHidden, className)} {...props}>
      {children}
    </Component>
  );
};

