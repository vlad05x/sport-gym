'use client';

import React from 'react';
import { Container as MuiContainer, ContainerProps as MuiContainerProps } from '@mui/material';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const containerVariants = cva('mx-auto', {
  variants: {
    size: {
      sm: 'max-w-sm px-4',
      md: 'max-w-md px-4',
      lg: 'max-w-lg px-4',
      xl: 'max-w-xl px-6',
      '2xl': 'max-w-2xl px-6',
      '3xl': 'max-w-3xl px-6',
      '4xl': 'max-w-4xl px-8',
      '5xl': 'max-w-5xl px-8',
      '6xl': 'max-w-6xl px-8',
      full: 'w-full px-4 sm:px-6 lg:px-8',
    },
    centered: {
      true: 'flex flex-col items-center justify-center',
      false: '',
    },
  },
  defaultVariants: {
    size: '4xl',
    centered: false,
  },
});

interface ContainerProps
  extends Omit<MuiContainerProps, 'ref'>, VariantProps<typeof containerVariants> {}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ size, centered, className, children, ...props }, ref) => {
    return (
      <MuiContainer
        ref={ref}
        className={cn(containerVariants({ size, centered, className }))}
        disableGutters
        {...props}
      >
        {children}
      </MuiContainer>
    );
  }
);

Container.displayName = 'Container';

interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  gap?: number;
  responsive?: boolean;
  autoFlow?: 'row' | 'column' | 'dense';
  alignItems?: 'start' | 'center' | 'end' | 'stretch';
  justifyItems?: 'start' | 'center' | 'end' | 'stretch';
}

const gridColsMap = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  6: 'grid-cols-6',
  12: 'grid-cols-12',
};

const gapMap: Record<number, string> = {
  0: 'gap-0',
  1: 'gap-1',
  2: 'gap-2',
  3: 'gap-3',
  4: 'gap-4',
  6: 'gap-6',
  8: 'gap-8',
  12: 'gap-12',
  16: 'gap-16',
};

const alignItemsMap = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

const justifyItemsMap = {
  start: 'justify-items-start',
  center: 'justify-items-center',
  end: 'justify-items-end',
  stretch: 'justify-items-stretch',
};

export const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  (
    {
      cols = 3,
      gap = 4,
      responsive = true,
      autoFlow = 'row',
      alignItems = 'stretch',
      justifyItems = 'start',
      className,
      children,
      ...props
    },
    ref
  ) => {
    const responsiveColsClass = responsive ? `md:${gridColsMap[cols]}` : gridColsMap[cols];
    const autoFlowClass = autoFlow === 'dense' ? 'auto-flow-dense' : `auto-flow-${autoFlow}`;

    return (
      <div
        ref={ref}
        className={cn(
          'grid grid-cols-1',
          responsiveColsClass,
          gapMap[gap] || 'gap-4',
          autoFlowClass,
          alignItemsMap[alignItems],
          justifyItemsMap[justifyItems],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Grid.displayName = 'Grid';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  fullWidth?: boolean;
  gradient?: boolean;
  gradientDirection?: 'to-r' | 'to-b' | 'to-br';
  py?: number;
  px?: number;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  (
    {
      fullWidth = false,
      gradient = false,
      gradientDirection = 'to-r',
      py = 16,
      px,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const pyMap: Record<number, string> = {
      0: 'py-0',
      4: 'py-4',
      8: 'py-8',
      12: 'py-12',
      16: 'py-16',
      20: 'py-20',
      24: 'py-24',
      32: 'py-32',
    };

    const pxMap: Record<number, string> = {
      4: 'px-4',
      6: 'px-6',
      8: 'px-8',
      12: 'px-12',
    };

    let bgClass = '';
    if (gradient) {
      bgClass = `bg-gradient-to-${gradientDirection} from-blue-50 to-orange-50 dark:from-gray-900 dark:to-gray-800`;
    }

    return (
      <section
        ref={ref}
        className={cn(
          'w-full',
          fullWidth ? 'px-0' : px ? pxMap[px] : 'px-4 sm:px-6 lg:px-8',
          pyMap[py] || 'py-16',
          bgClass,
          className
        )}
        {...props}
      >
        {children}
      </section>
    );
  }
);

Section.displayName = 'Section';
