'use client';

import React from 'react';
import { Card, CardContent, CardHeader, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface InfoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  icon?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  footer?: React.ReactNode;
  elevated?: boolean;
  animated?: boolean;
  clickable?: boolean;
  onClick?: () => void;
}

export const InfoCard = React.forwardRef<HTMLDivElement, InfoCardProps>(
  (
    {
      title,
      description,
      icon,
      image,
      imageAlt,
      footer,
      elevated = false,
      animated = true,
      clickable = false,
      onClick,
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
        transition: { duration: 0.5 },
      },
      hover: {
        y: -8,
        transition: { duration: 0.3 },
      },
    };

    const content = (
      <Card
        ref={ref}
        className={cn(
          'h-full transition-all',
          elevated && 'shadow-lg',
          clickable && 'cursor-pointer',
          className
        )}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          '&:hover': clickable ? { boxShadow: 8 } : {},
        }}
        {...props}
      >
        {image && (
          <Box
            component="img"
            src={image}
            alt={imageAlt || title}
            className="h-48 w-full object-cover"
          />
        )}

        {icon && !image && (
          <Box className="flex items-center justify-center bg-gradient-to-r from-blue-50 to-orange-50 p-6 dark:from-gray-800 dark:to-gray-700">
            <Box className="text-4xl">{icon}</Box>
          </Box>
        )}

        <CardHeader className="pb-2">
          <Typography variant="h6" component="h3" className="font-bold">
            {title}
          </Typography>
        </CardHeader>

        <CardContent className="flex-1">
          <Typography variant="body2" color="text.secondary" className="line-clamp-3">
            {description}
          </Typography>
        </CardContent>

        {footer && <Box className="border-t px-6 py-4">{footer}</Box>}
      </Card>
    );

    if (animated) {
      return (
        <motion.div
          initial="hidden"
          whileInView="visible"
          whileHover={clickable ? 'hover' : undefined}
          viewport={{ once: true }}
          variants={containerVariants}
          onClick={onClick}
        >
          {content}
        </motion.div>
      );
    }

    return (
      <div onClick={onClick} className={clickable ? 'cursor-pointer' : ''}>
        {content}
      </div>
    );
  }
);

InfoCard.displayName = 'InfoCard';
