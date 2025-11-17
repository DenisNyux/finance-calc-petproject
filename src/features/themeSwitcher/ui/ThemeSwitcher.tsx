import { useDispatch, useSelector } from 'react-redux';
import { Button } from '@/shared/ui';
import { toggleTheme } from '@/shared/lib/theme/themeSlice';
import { useTheme } from '@/shared/lib/theme/useTheme';
import { type RootState } from '@/shared/config/store';
import { type Theme } from '@/shared/lib/theme/themeSlice';

const THEME_CONFIG: Record<Theme, { icon: string; ariaLabel: string }> = {
  light: {
    icon: '☀️',
    ariaLabel: 'Переключить на темную тему',
  },
  dark: {
    icon: '🌙',
    ariaLabel: 'Переключить на светлую тему',
  },
};

export const ThemeSwitcher = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state: RootState) => state.theme.theme);
  
  // Синхронизируем тему с DOM при изменении
  useTheme();

  const handleToggle = () => {
    dispatch(toggleTheme());
  };

  const { icon, ariaLabel } = THEME_CONFIG[theme];

  return (
    <Button
      variant="secondary"
      onClick={handleToggle}
      aria-label={ariaLabel}
      aria-pressed={theme === 'dark'}
      type="button"
    >
      {icon}
    </Button>
  );
};

