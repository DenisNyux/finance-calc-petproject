import { type HTMLAttributes, type ReactNode } from 'react';
import clsx, { type ClassValue } from 'clsx';
import styles from './Box.module.css';

type BoxPadding = 'none' | 'small' | 'medium' | 'large';
type BoxSpacing = 'none' | 'small' | 'medium' | 'large';
type BoxDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';

interface BoxProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  children: ReactNode;
  className?: ClassValue;
  padding?: BoxPadding;
  spacing?: BoxSpacing;
  direction?: BoxDirection;
  as?: 'div' | 'section' | 'article' | 'aside' | 'header' | 'footer';
  role?: string;
}

export const Box = ({
  children,
  className,
  padding = 'none',
  spacing = 'medium',
  direction = 'row',
  as: Component = 'div',
  role,
  ...props
}: BoxProps) => {
  return (
    <Component
      className={clsx(
        styles.box,
        styles[`padding-${padding}`],
        styles[`spacing-${spacing}`],
        styles[`direction-${direction}`],
        className
      )}
      role={role}
      {...props}
    >
      {children}
    </Component>
  );
};

