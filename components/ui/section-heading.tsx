'use client';

import React from 'react';
import { Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  highlighted?: boolean;
  variant?: 'h1' | 'h2' | 'h3';
  animated?: boolean;
}

export const SectionHeading = React.forwardRef<HTMLDivElement, SectionHeadingProps>(
  (
    {
      title,
      subtitle,
      align = 'center',
      highlighted = false,
      variant = 'h2',
      animated = true,
      className,
      ...props
    },
    ref
  ) => {
    const containerVariants = {
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.6,
          staggerChildren: 0.1,
        },
      },
    };

    const itemVariants = {
      hidden: { opacity: 0, y: 10 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    const titleText = highlighted ? (
      <Box component="span" className="relative inline-block">
        <Typography
          variant={variant}
          component="span"
          className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent"
        >
          {title}
        </Typography>
      </Box>
    ) : (
      <Typography variant={variant} component="span">
        {title}
      </Typography>
    );

    const content = (
      <Box
        ref={ref}
        className={cn(
          'flex flex-col gap-2',
          align === 'center' && 'items-center text-center',
          align === 'left' && 'items-start text-left',
          align === 'right' && 'items-end text-right',
          className
        )}
        {...props}
      >
        {titleText}
        {subtitle && (
          <Typography variant="body1" color="text.secondary" className="max-w-2xl pt-1">
            {subtitle}
          </Typography>
        )}
      </Box>
    );

    if (animated) {
      return (
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.div variants={containerVariants}>
            <motion.div variants={itemVariants}>{content}</motion.div>
          </motion.div>
        </motion.div>
      );
    }

    return content;
  }
);

SectionHeading.displayName = 'SectionHeading';
