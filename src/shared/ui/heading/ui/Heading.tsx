import { type HTMLAttributes, type ReactNode } from 'react';
import clsx, { type ClassValue } from 'clsx';
import styles from './Heading.module.css';

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
type HeadingWeight = 'normal' | 'medium' | 'semibold' | 'bold';

interface HeadingProps extends Omit<HTMLAttributes<HTMLHeadingElement>, 'className'> {
  children: ReactNode;
  level?: HeadingLevel;
  size?: HeadingSize;
  weight?: HeadingWeight;
  className?: ClassValue;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  'aria-label'?: string;
  'aria-describedby'?: string;
  focusable?: boolean;
}

export const Heading = ({
  children,
  level = 1,
  size,
  weight = 'semibold',
  className,
  as,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  focusable = true,
  ...props
}: HeadingProps) => {
  // Определяем, какой HTML-тег использовать
  const Component = as || (`h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6');
  
  // Если size не указан, используем размер по умолчанию на основе level
  const defaultSize: Record<HeadingLevel, HeadingSize> = {
    1: '4xl',
    2: '3xl',
    3: '2xl',
    4: 'xl',
    5: 'lg',
    6: 'md',
  };
  
  const finalSize = size || defaultSize[level];

  return (
    <Component
      className={clsx(
        styles.heading,
        styles[`size-${finalSize}`],
        styles[`weight-${weight}`],
        className
      )}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      tabIndex={focusable ? 0 : undefined}
      {...props}
    >
      {children}
    </Component>
  );
};
