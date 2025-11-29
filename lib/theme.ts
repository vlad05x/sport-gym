import { createTheme, type PaletteMode } from '@mui/material/styles';
import { PaletteOptions } from '@mui/material';

// Athletic brand color palette - energetic, professional
const athleticPalette = {
  // Primary: Electric Blue (primary CTA, interactive elements)
  primary: '#0369A1',
  primaryLight: '#0EA5E9',
  primaryLightest: '#38BDF8',
  primaryDark: '#02396B',

  // Secondary: Vibrant Orange (accents, energy)
  secondary: '#F97316',
  secondaryLight: '#FB923C',
  secondaryLightest: '#FDBA74',
  secondaryDark: '#C2410C',

  // Accent: Lime Green (success, achievements)
  accent: '#22C55E',
  accentLight: '#4ADE80',
  accentDark: '#16A34A',

  // Neutral grays
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },

  // Red for destructive actions
  red: '#EF4444',

  // Status colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
};

const lightPalette: PaletteOptions = {
  mode: 'light',
  primary: {
    main: athleticPalette.primary,
    light: athleticPalette.primaryLight,
    dark: athleticPalette.primaryDark,
  },
  secondary: {
    main: athleticPalette.secondary,
    light: athleticPalette.secondaryLight,
    dark: athleticPalette.secondaryDark,
  },
  background: {
    default: athleticPalette.gray[50],
    paper: '#FFFFFF',
  },
  text: {
    primary: athleticPalette.gray[900],
    secondary: athleticPalette.gray[600],
    disabled: athleticPalette.gray[400],
  },
  divider: athleticPalette.gray[200],
  success: {
    main: athleticPalette.success,
    light: athleticPalette.accentLight,
    dark: athleticPalette.accentDark,
  },
  warning: {
    main: athleticPalette.warning,
  },
  error: {
    main: athleticPalette.error,
  },
  info: {
    main: athleticPalette.info,
  },
};

const darkPalette: PaletteOptions = {
  mode: 'dark',
  primary: {
    main: athleticPalette.primaryLight,
    light: athleticPalette.primaryLightest,
    dark: athleticPalette.primary,
  },
  secondary: {
    main: athleticPalette.secondaryLight,
    light: athleticPalette.secondaryLightest,
    dark: athleticPalette.secondary,
  },
  background: {
    default: athleticPalette.gray[900],
    paper: athleticPalette.gray[800],
  },
  text: {
    primary: athleticPalette.gray[50],
    secondary: athleticPalette.gray[300],
    disabled: athleticPalette.gray[600],
  },
  divider: athleticPalette.gray[700],
  success: {
    main: athleticPalette.accentLight,
    light: athleticPalette.accentLight,
    dark: athleticPalette.accent,
  },
  warning: {
    main: athleticPalette.warning,
  },
  error: {
    main: athleticPalette.error,
  },
  info: {
    main: athleticPalette.info,
  },
};

const createAthleticTheme = (mode: PaletteMode = 'light') => {
  const isLight = mode === 'light';
  const palette = isLight ? lightPalette : darkPalette;

  return createTheme({
    palette,
    typography: {
      fontFamily: 'var(--font-inter)',
      h1: {
        fontFamily: 'var(--font-poppins)',
        fontSize: '3rem',
        fontWeight: 700,
        lineHeight: 1.2,
        letterSpacing: '-0.02em',
      },
      h2: {
        fontFamily: 'var(--font-poppins)',
        fontSize: '2.25rem',
        fontWeight: 700,
        lineHeight: 1.3,
        letterSpacing: '-0.015em',
      },
      h3: {
        fontFamily: 'var(--font-poppins)',
        fontSize: '1.875rem',
        fontWeight: 600,
        lineHeight: 1.4,
        letterSpacing: '-0.01em',
      },
      h4: {
        fontFamily: 'var(--font-poppins)',
        fontSize: '1.5rem',
        fontWeight: 600,
        lineHeight: 1.4,
      },
      h5: {
        fontFamily: 'var(--font-poppins)',
        fontSize: '1.25rem',
        fontWeight: 600,
        lineHeight: 1.5,
      },
      h6: {
        fontFamily: 'var(--font-poppins)',
        fontSize: '1rem',
        fontWeight: 600,
        lineHeight: 1.5,
      },
      body1: {
        fontSize: '1rem',
        lineHeight: 1.5,
        letterSpacing: '0.015em',
      },
      body2: {
        fontSize: '0.875rem',
        lineHeight: 1.57,
        letterSpacing: '0.015em',
      },
      subtitle1: {
        fontSize: '1rem',
        fontWeight: 500,
        lineHeight: 1.5,
      },
      subtitle2: {
        fontSize: '0.875rem',
        fontWeight: 500,
        lineHeight: 1.57,
      },
      button: {
        fontWeight: 600,
        textTransform: 'none',
        letterSpacing: '0.015em',
      },
      caption: {
        fontSize: '0.75rem',
        lineHeight: 1.67,
        letterSpacing: '0.04em',
      },
    },
    shape: {
      borderRadius: 8,
    },
    shadows: [
      'none',
      '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ] as any,
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            margin: 0,
            padding: 0,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            textTransform: 'none',
            fontWeight: 600,
            transition: 'all 0.2s ease-in-out',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            backgroundImage: 'none',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 6,
            fontWeight: 500,
          },
        },
      },
    },
  });
};

export const lightTheme = createAthleticTheme('light');
export const darkTheme = createAthleticTheme('dark');

// Default theme (light)
export const theme = lightTheme;
export type { PaletteMode };
