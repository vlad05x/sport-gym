'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-lg font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        default:
          'bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500 dark:bg-blue-500 dark:hover:bg-blue-600',
        destructive:
          'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500 dark:bg-red-600 dark:hover:bg-red-700',
        outline:
          'border-2 border-gray-300 bg-white text-gray-900 hover:bg-gray-50 focus-visible:ring-gray-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-50 dark:hover:bg-gray-800',
        secondary:
          'bg-orange-500 text-white hover:bg-orange-600 focus-visible:ring-orange-500 dark:bg-orange-600 dark:hover:bg-orange-700',
        ghost:
          'text-gray-900 hover:bg-gray-100 focus-visible:ring-gray-500 dark:text-gray-50 dark:hover:bg-gray-800',
        link: 'text-blue-600 underline-offset-4 hover:underline dark:text-blue-400',
        soft: 'bg-blue-100 text-blue-900 hover:bg-blue-200 focus-visible:ring-blue-500 dark:bg-blue-900 dark:text-blue-100 dark:hover:bg-blue-800',
      },
      size: {
        xs: 'h-7 px-2 text-xs',
        sm: 'h-9 px-3 text-sm',
        default: 'h-10 px-4 py-2 text-sm',
        lg: 'h-12 px-6 text-base',
        xl: 'h-14 px-8 text-lg',
        icon: 'h-10 w-10',
        'icon-sm': 'h-8 w-8',
        'icon-lg': 'h-12 w-12',
      },
      fullWidth: {
        true: 'w-full',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      fullWidth: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  animated?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      animated = true,
      leftIcon,
      rightIcon,
      children,
      ...props
    },
    ref
  ) => {
    const buttonVariantClass = buttonVariants({ variant, size, fullWidth, className });

    const motionVariants = {
      whileHover: { scale: 1.02 },
      whileTap: { scale: 0.98 },
      transition: { duration: 0.2 },
    };

    const content = (
      <button className={cn(buttonVariantClass)} ref={ref} {...props}>
        {leftIcon && <span className="mr-2 flex items-center">{leftIcon}</span>}
        {children}
        {rightIcon && <span className="ml-2 flex items-center">{rightIcon}</span>}
      </button>
    );

    if (animated && !props.disabled) {
      const cleanedProps = Object.fromEntries(
        Object.entries(props).filter(
          ([key]) => !['onDrag', 'onDragStart', 'onDragEnd'].includes(key)
        )
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ) as any;

      return (
        <motion.button
          className={cn(buttonVariantClass)}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          ref={ref as any}
          whileHover={motionVariants.whileHover}
          whileTap={motionVariants.whileTap}
          transition={motionVariants.transition}
          {...cleanedProps}
        >
          {leftIcon && <span className="mr-2 flex items-center">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="ml-2 flex items-center">{rightIcon}</span>}
        </motion.button>
      );
    }

    return content;
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };
