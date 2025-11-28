import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#0ea5e9',
      light: '#38bdf8',
      dark: '#0369a1',
    },
    secondary: {
      main: '#ec4899',
      light: '#f472b6',
      dark: '#be185d',
    },
  },
  typography: {
    fontFamily: 'var(--font-inter)',
    h1: {
      fontFamily: 'var(--font-poppins)',
    },
    h2: {
      fontFamily: 'var(--font-poppins)',
    },
    h3: {
      fontFamily: 'var(--font-poppins)',
    },
    h4: {
      fontFamily: 'var(--font-poppins)',
    },
    h5: {
      fontFamily: 'var(--font-poppins)',
    },
    h6: {
      fontFamily: 'var(--font-poppins)',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
        },
      },
    },
  },
});
