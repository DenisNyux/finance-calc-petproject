import { type ReactNode } from 'react';

import { AppHeader } from '@/widgets/header';
import { AppFooter } from '@/widgets/footer';
import { ThemeSwitcher } from '@/features/themeSwitcher';
import { Main } from '@/shared/ui';
import { ACCESSIBILITY_LABELS } from '@/entities/accessibility';

import clsx, { type ClassValue } from 'clsx';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
  className?: ClassValue;
  showHeader?: boolean;
  showFooter?: boolean;
}

export const Layout = ({
  children,
  className,
  showHeader = true,
  showFooter = true,
}: LayoutProps) => {
  return (
    <>
      {showHeader && <AppHeader rightSlot={<ThemeSwitcher />} />}
      <Main 
        id="main-content" 
        className={clsx(styles.layout, className)}
        aria-label={ACCESSIBILITY_LABELS.homePage.mainLabel}
      >
        {children}
      </Main>
      {showFooter && <AppFooter />}
    </>
  );
};

