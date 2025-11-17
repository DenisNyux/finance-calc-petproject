import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { getInitialTheme, THEME_STORAGE_KEY } from './getInitialTheme';

export type Theme = 'light' | 'dark';

// Применяем тему синхронно при загрузке модуля, чтобы избежать мигания
const initialTheme = getInitialTheme();

if (typeof document !== 'undefined') {
  document.documentElement.setAttribute('data-theme', initialTheme);
}

interface ThemeState {
  theme: Theme;
}

const initialState: ThemeState = {
  theme: initialTheme,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload;
      localStorage.setItem(THEME_STORAGE_KEY, action.payload);
    },
    toggleTheme: (state) => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      state.theme = newTheme;
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    },
  },
});

export const { setTheme, toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;

