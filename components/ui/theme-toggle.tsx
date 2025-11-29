'use client';

import React from 'react';
import { IconButton, Tooltip } from '@mui/material';
import { motion } from 'framer-motion';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useTheme } from '@/contexts/theme-context';

interface ThemeToggleProps extends React.HTMLAttributes<HTMLDivElement> {
  tooltipPlacement?: 'top' | 'bottom' | 'left' | 'right';
  size?: 'small' | 'medium' | 'large';
}

export const ThemeToggle = React.forwardRef<HTMLDivElement, ThemeToggleProps>(
  ({ tooltipPlacement = 'bottom', size = 'medium', ...props }, ref) => {
    const { mode, toggleTheme } = useTheme();

    const iconVariants = {
      initial: { scale: 1, rotate: 0 },
      animate: { scale: 0.95, rotate: 20 },
      exit: { scale: 1, rotate: 0 },
    };

    return (
      <div ref={ref} {...props}>
        <Tooltip
          title={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          placement={tooltipPlacement}
          arrow
        >
          <motion.div
            initial={false}
            animate={mode === 'dark' ? 'animate' : 'initial'}
            exit="exit"
            variants={iconVariants}
            transition={{ duration: 0.3 }}
          >
            <IconButton
              onClick={toggleTheme}
              size={size}
              aria-label="Toggle theme"
              sx={{
                transition: 'all 0.3s ease-in-out',
              }}
            >
              {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>
          </motion.div>
        </Tooltip>
      </div>
    );
  }
);

ThemeToggle.displayName = 'ThemeToggle';
