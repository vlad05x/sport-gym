'use client';

import React from 'react';
import { Card, CardContent, Typography, Box, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string | number;
  unit?: string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  animated?: boolean;
}

export const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  (
    { label, value, unit, icon, trend, color = 'primary', animated = true, className, ...props },
    ref
  ) => {
    const theme = useTheme();
    const colorValue = theme.palette[color]?.main || theme.palette.primary.main;

    const containerVariants = {
      hidden: { opacity: 0, scale: 0.9 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.4 },
      },
      hover: {
        y: -4,
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        transition: { duration: 0.3 },
      },
    };

    const content = (
      <Card
        ref={ref}
        className={cn('relative overflow-hidden', className)}
        sx={{
          backgroundImage: `linear-gradient(135deg, ${colorValue}08 0%, transparent 100%)`,
          borderLeft: `4px solid ${colorValue}`,
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            boxShadow: theme.shadows[6],
            transform: 'translateY(-4px)',
          },
        }}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        {...(props as any)}
      >
        <CardContent className="relative z-10">
          <Box className="mb-4 flex items-start justify-between">
            <Typography variant="body2" color="text.secondary" className="font-semibold">
              {label}
            </Typography>
            {icon && (
              <Box className="rounded-lg p-2" sx={{ backgroundColor: `${colorValue}15` }}>
                {React.cloneElement(
                  icon as React.ReactElement,
                  {
                    sx: { color: colorValue, fontSize: 24 },
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  } as any
                )}
              </Box>
            )}
          </Box>

          <Box className="flex items-baseline gap-2">
            <Typography
              variant="h3"
              className="font-bold"
              sx={{
                color: colorValue,
                lineHeight: 1,
              }}
            >
              {value}
            </Typography>
            {unit && (
              <Typography variant="body2" color="text.secondary">
                {unit}
              </Typography>
            )}
          </Box>

          {trend && (
            <Box className="mt-3 flex items-center gap-1">
              <Typography
                variant="caption"
                sx={{
                  color: trend.isPositive ? theme.palette.success.main : theme.palette.error.main,
                  fontWeight: 600,
                }}
              >
                {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
              </Typography>
              <Typography variant="caption" color="text.secondary">
                vs last period
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    );

    if (animated) {
      return (
        <motion.div
          initial="hidden"
          whileInView="visible"
          whileHover="hover"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {content}
        </motion.div>
      );
    }

    return content;
  }
);

StatCard.displayName = 'StatCard';
