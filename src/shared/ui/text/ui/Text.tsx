import { type HTMLAttributes, type ReactNode } from 'react';
import clsx, { type ClassValue } from 'clsx';
import styles from './Text.module.css';

interface TextProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'className'> {
  children: ReactNode;
  className?: ClassValue;
  bold?: boolean;
  as?: 'span' | 'dt' | 'dd' | 'div';
  focusable?: boolean;
}

export const Text = ({
  children,
  className,
  bold = false,
  as: Component = 'span',
  focusable,
  ...props
}: TextProps) => {
  // По умолчанию: false для inline элементов (span), true для блочных (div)
  const isFocusable =
    focusable !== undefined
      ? focusable
      : Component === 'div' || Component === 'dt' || Component === 'dd';

  return (
    <Component
      className={clsx(styles.text, className)}
      tabIndex={isFocusable ? 0 : undefined}
      role={isFocusable ? 'text' : undefined}
      {...props}
    >
      {bold ? <strong>{children}</strong> : children}
    </Component>
  );
};

