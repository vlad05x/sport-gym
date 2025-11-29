'use client';

import React from 'react';
import { Card, CardContent, Box, Typography, Chip, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface ScheduleEvent {
  id: string;
  time: string;
  title: string;
  location?: string;
  instructor?: string;
  capacity?: string;
  status?: 'available' | 'full' | 'cancelled';
  tags?: string[];
  onClick?: () => void;
}

interface ScheduleCardProps extends React.HTMLAttributes<HTMLDivElement> {
  date: string;
  events: ScheduleEvent[];
  animated?: boolean;
  compact?: boolean;
}

const getStatusColor = (
  status?: string
): 'success' | 'warning' | 'error' | 'default' | 'primary' => {
  if (status === 'available') return 'success';
  if (status === 'full') return 'warning';
  if (status === 'cancelled') return 'error';
  return 'default';
};

const ScheduleEventItem: React.FC<{
  event: ScheduleEvent;
  compact?: boolean;
  onClick?: () => void;
}> = ({ event, compact = false, onClick }) => {
  const theme = useTheme();

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
    hover: { x: 4, transition: { duration: 0.2 } },
  };

  return (
    <motion.div
      variants={itemVariants}
      whileHover="hover"
      onClick={onClick}
      className={cn(
        'cursor-pointer rounded-lg border border-gray-200 p-3 transition-all dark:border-gray-700',
        'hover:shadow-md',
        onClick && 'cursor-pointer'
      )}
    >
      <Box className="flex items-start justify-between gap-2">
        <Box className="flex-1">
          <Box className="flex items-center gap-2">
            <Typography
              variant="subtitle2"
              className="font-bold"
              sx={{ color: theme.palette.primary.main }}
            >
              {event.time}
            </Typography>
            {event.status && (
              <Chip
                label={event.status}
                size="small"
                color={getStatusColor(event.status)}
                variant="filled"
              />
            )}
          </Box>

          <Typography variant="body2" className="mt-1 font-semibold">
            {event.title}
          </Typography>

          {!compact && (
            <Box className="mt-2 space-y-1 text-sm">
              {event.instructor && (
                <Typography variant="caption" color="text.secondary">
                  <strong>Instructor:</strong> {event.instructor}
                </Typography>
              )}
              {event.location && (
                <Typography variant="caption" color="text.secondary">
                  <strong>Location:</strong> {event.location}
                </Typography>
              )}
              {event.capacity && (
                <Typography variant="caption" color="text.secondary">
                  <strong>Capacity:</strong> {event.capacity}
                </Typography>
              )}
            </Box>
          )}
        </Box>
      </Box>

      {event.tags && event.tags.length > 0 && (
        <Box className="mt-2 flex flex-wrap gap-1">
          {event.tags.map((tag) => (
            <Chip key={tag} label={tag} size="small" variant="outlined" />
          ))}
        </Box>
      )}
    </motion.div>
  );
};

export const ScheduleCard = React.forwardRef<HTMLDivElement, ScheduleCardProps>(
  ({ date, events, animated = true, compact = false, className, ...props }, ref) => {
    const containerVariants = {
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.5,
          staggerChildren: 0.1,
        },
      },
    };

    const headerVariants = {
      hidden: { opacity: 0, x: -20 },
      visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
    };

    const content = (
      <Card ref={ref} className={cn('overflow-hidden', className)} {...props}>
        <motion.div variants={headerVariants}>
          <Box className="border-b bg-gradient-to-r from-blue-50 to-blue-100 px-6 py-4 dark:from-gray-800 dark:to-gray-700">
            <Typography variant="h6" className="font-bold">
              {date}
            </Typography>
          </Box>
        </motion.div>

        <CardContent className="space-y-3 p-6">
          {events.length > 0 ? (
            events.map((event, index) => (
              <motion.div
                key={event.id}
                variants={headerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.05 }}
              >
                <ScheduleEventItem event={event} compact={compact} onClick={event.onClick} />
              </motion.div>
            ))
          ) : (
            <Typography variant="body2" color="text.secondary" className="py-8 text-center">
              No events scheduled
            </Typography>
          )}
        </CardContent>
      </Card>
    );

    if (animated) {
      return (
        <motion.div
          initial="hidden"
          whileInView="visible"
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

ScheduleCard.displayName = 'ScheduleCard';
