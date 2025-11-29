'use client';

import React from 'react';
import { Card, CardContent, Box, Typography, Avatar, Rating } from '@mui/material';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TestimonialBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  quote: string;
  author: string;
  role?: string;
  company?: string;
  avatar?: string;
  rating?: number;
  highlighted?: boolean;
  animated?: boolean;
}

export const TestimonialBlock = React.forwardRef<HTMLDivElement, TestimonialBlockProps>(
  (
    {
      quote,
      author,
      role,
      company,
      avatar,
      rating,
      highlighted = false,
      animated = true,
      className,
      ...props
    },
    ref
  ) => {
    const containerVariants = {
      hidden: { opacity: 0, scale: 0.95 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5 },
      },
      hover: {
        y: -4,
        transition: { duration: 0.3 },
      },
    };

    const quoteVariants = {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { delay: 0.2, duration: 0.5 } },
    };

    const content = (
      <Card
        ref={ref}
        className={cn(
          'relative overflow-hidden transition-all',
          highlighted &&
            'border-2 border-blue-500 bg-gradient-to-br from-blue-50 to-transparent dark:from-blue-950',
          className
        )}
        {...props}
      >
        <CardContent className="space-y-4">
          {rating && (
            <Box className="flex items-center gap-2">
              <Rating value={rating} readOnly size="small" />
              <Typography variant="caption" color="text.secondary">
                {rating}/5
              </Typography>
            </Box>
          )}

          <Box className="relative">
            <Typography
              variant="body1"
              className="italic leading-relaxed"
              sx={{
                '&:before': {
                  content: '"\\201C"',
                  fontSize: '2rem',
                  lineHeight: '0.1em',
                  marginRight: '0.25rem',
                  verticalAlign: '-0.4em',
                  color: 'primary.main',
                },
                '&:after': {
                  content: '"\\201D"',
                  fontSize: '2rem',
                  lineHeight: '0.1em',
                  marginLeft: '0.25rem',
                  verticalAlign: '-0.4em',
                  color: 'primary.main',
                },
              }}
            >
              {quote}
            </Typography>
          </Box>

          <Box className="flex items-center gap-3 border-t pt-4">
            {avatar && (
              <Avatar
                src={avatar}
                alt={author}
                sx={{ width: 48, height: 48 }}
                aria-label={`${author}'s avatar`}
              />
            )}

            <Box className="flex-1">
              <Typography variant="subtitle2" className="font-bold">
                {author}
              </Typography>
              {(role || company) && (
                <Typography variant="caption" color="text.secondary">
                  {role}
                  {role && company && ' at '}
                  {company}
                </Typography>
              )}
            </Box>
          </Box>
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
          style={{ display: 'block' }}
          onDrag={undefined}
        >
          <motion.div variants={quoteVariants} style={{ display: 'block' }} onDrag={undefined}>
            {content}
          </motion.div>
        </motion.div>
      );
    }

    return content;
  }
);

TestimonialBlock.displayName = 'TestimonialBlock';

interface TestimonialGridProps extends React.HTMLAttributes<HTMLDivElement> {
  testimonials: Array<Omit<TestimonialBlockProps, 'animated'>>;
  cols?: 1 | 2 | 3;
  gap?: number;
  animated?: boolean;
}

export const TestimonialGrid = React.forwardRef<HTMLDivElement, TestimonialGridProps>(
  ({ testimonials, cols = 2, gap = 4, animated = true, className, ...props }, ref) => {
    const colsMap = {
      1: 'grid-cols-1',
      2: 'md:grid-cols-2',
      3: 'md:grid-cols-2 lg:grid-cols-3',
    };

    const gapMap = {
      2: 'gap-2',
      3: 'gap-3',
      4: 'gap-4',
      6: 'gap-6',
      8: 'gap-8',
    };

    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
          delayChildren: 0.3,
        },
      },
    };

    const itemVariants = {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    return (
      <motion.div
        ref={ref}
        initial={animated ? 'hidden' : undefined}
        whileInView={animated ? 'visible' : undefined}
        viewport={{ once: true }}
        variants={animated ? containerVariants : undefined}
        className={cn(`grid ${colsMap[cols]} ${gapMap[gap as keyof typeof gapMap]}`, className)}
        onDrag={undefined}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        {...(props as any)}
      >
        {testimonials.map((testimonial) => (
          <motion.div
            key={testimonial.author}
            variants={animated ? itemVariants : undefined}
            initial={animated ? 'hidden' : undefined}
            whileInView={animated ? 'visible' : undefined}
            viewport={{ once: true }}
            onDrag={undefined}
          >
            <TestimonialBlock {...testimonial} animated={false} />
          </motion.div>
        ))}
      </motion.div>
    );
  }
);

TestimonialGrid.displayName = 'TestimonialGrid';
