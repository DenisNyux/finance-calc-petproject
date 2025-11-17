import { type HTMLAttributes, type ReactNode } from 'react';
import clsx, { type ClassValue } from 'clsx';
import styles from './Paragraph.module.css';

interface ParagraphProps extends Omit<HTMLAttributes<HTMLParagraphElement>, 'className'> {
  children: ReactNode;
  className?: ClassValue;
  bold?: boolean;
  focusable?: boolean;
}

export const Paragraph = ({
  children,
  className,
  bold = false,
  focusable = true,
  ...props
}: ParagraphProps) => {
  return (
    <p
      className={clsx(styles.paragraph, className)}
      tabIndex={focusable ? 0 : undefined}
      role={focusable ? 'text' : undefined}
      {...props}
    >
      {bold ? <strong>{children}</strong> : children}
    </p>
  );
};
