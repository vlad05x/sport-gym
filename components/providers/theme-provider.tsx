'use client';

import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { lightTheme, darkTheme } from '@/lib/theme';
import { useTheme } from '@/contexts/theme-context';

export function MuiTheme({ children }: { children: React.ReactNode }) {
  const { mode } = useTheme();
  const currentTheme = mode === 'dark' ? darkTheme : lightTheme;

  return (
    <AppRouterCacheProvider>
      <MuiThemeProvider theme={currentTheme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </AppRouterCacheProvider>
  );
}
