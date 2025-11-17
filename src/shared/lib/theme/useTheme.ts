import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { type RootState } from '@/shared/config/store';

export const useTheme = () => {
  const theme = useSelector((state: RootState) => state.theme.theme);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
  }, [theme]);

  return theme;
};

