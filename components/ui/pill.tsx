'use client';

import React from 'react';
import { Chip, type ChipProps } from '@mui/material';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const pillVariants = cva('', {
  variants: {
    variant: {
      default: '',
      outline: '',
      soft: '',
    },
    size: {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    },
    color: {
      primary: '',
      secondary: '',
      success: '',
      warning: '',
      error: '',
      info: '',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
    color: 'primary',
  },
});

interface PillProps
  extends Omit<ChipProps, 'variant' | 'size' | 'color'>, VariantProps<typeof pillVariants> {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Pill = React.forwardRef<HTMLDivElement, PillProps>(
  (
    {
      variant: variantProp = 'default',
      size = 'md',
      color: colorProp = 'primary',
      leftIcon,
      rightIcon,
      label,
      className,
      ...props
    },
    ref
  ) => {
    const muiVariant = variantProp === 'outline' ? 'outlined' : 'filled';
    const muiColor = (
      colorProp === 'primary' || colorProp === 'secondary' ? colorProp : colorProp
    ) as 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | undefined;
    const muiSize = (size === 'sm' ? 'small' : 'medium') as 'small' | 'medium';

    const icon = leftIcon ? <span className="mr-1 flex items-center">{leftIcon}</span> : undefined;

    const labelContent = (
      <span className="flex items-center gap-1">
        {label}
        {rightIcon && <span className="ml-1 flex items-center">{rightIcon}</span>}
      </span>
    );

    return (
      <Chip
        ref={ref}
        variant={muiVariant}
        color={muiColor}
        size={muiSize}
        label={labelContent}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        icon={leftIcon ? (icon as any) : undefined}
        className={cn(pillVariants({ size, color: colorProp }), className)}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        {...(props as any)}
      />
    );
  }
);

Pill.displayName = 'Pill';

interface PillGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  items: Array<{
    id: string;
    label: string;
    onClick?: () => void;
    variant?: 'default' | 'outline' | 'soft';
    color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  }>;
  size?: 'sm' | 'md' | 'lg';
}

export const PillGroup = React.forwardRef<HTMLDivElement, PillGroupProps>(
  ({ items, size = 'md', className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('flex flex-wrap gap-2', className)} role="group" {...props}>
        {items.map((item) => (
          <Pill
            key={item.id}
            label={item.label}
            onClick={item.onClick}
            variant={item.variant || 'default'}
            color={item.color || 'primary'}
            size={size}
            clickable={!!item.onClick}
          />
        ))}
      </div>
    );
  }
);

PillGroup.displayName = 'PillGroup';
