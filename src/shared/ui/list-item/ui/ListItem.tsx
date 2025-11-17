import { type HTMLAttributes, type ReactNode } from 'react';
import clsx, { type ClassValue } from 'clsx';
import styles from './ListItem.module.css';

interface ListItemProps extends Omit<HTMLAttributes<HTMLLIElement>, 'className'> {
  children: ReactNode;
  className?: ClassValue;
}

export const ListItem = ({ children, className, ...props }: ListItemProps) => {
  return (
    <li className={clsx(styles.listItem, className)} {...props}>
      {children}
    </li>
  );
};

