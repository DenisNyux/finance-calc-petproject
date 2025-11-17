import { Box } from '@/shared/ui';
import { Paragraph } from '@/shared/ui/paragraph';
import styles from './AppFooter.module.css';

export const AppFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box as="footer" className={styles.footer} role="contentinfo" direction="row" style={{ justifyContent: 'center' }}>
      <Paragraph className={styles.text}>
        © {currentYear} Статистика доходов и расходов.
      </Paragraph>
    </Box>
  );
};

