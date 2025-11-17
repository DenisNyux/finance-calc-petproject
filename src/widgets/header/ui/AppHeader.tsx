import { type ReactNode } from 'react';
import { Box, Heading } from '@/shared/ui';
import styles from './AppHeader.module.css';

interface AppHeaderProps {
  rightSlot?: ReactNode;
}

export const AppHeader = ({ rightSlot }: AppHeaderProps) => {
  return (
    <Box as="header" className={styles.header} role="banner" padding="medium" spacing="medium" direction="row">
      <Heading level={1} size="3xl">
        Статистика доходов и расходов
      </Heading>
      {rightSlot}
    </Box>
  );
};

