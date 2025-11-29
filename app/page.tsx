'use client';

import { Box, Stack, Typography } from '@mui/material';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PeopleIcon from '@mui/icons-material/People';

import {
  Button,
  SectionHeading,
  StatCard,
  InfoCard,
  ScheduleCard,
  TestimonialGrid,
  PillGroup,
  Container,
  Grid,
  Section,
  ThemeToggle,
} from '@/components/ui';
import { APP_NAME, APP_DESCRIPTION } from '@/data/constants';
import type { ScheduleEvent } from '@/components/ui';

export default function Home() {
  const scheduleEvents: ScheduleEvent[] = [
    {
      id: '1',
      time: '06:00 AM',
      title: 'Morning Yoga',
      instructor: 'Sarah Johnson',
      location: 'Studio A',
      capacity: '12/20',
      status: 'available',
      tags: ['Yoga', 'Beginner'],
    },
    {
      id: '2',
      time: '08:00 AM',
      title: 'HIIT Training',
      instructor: 'Mike Chen',
      location: 'Main Hall',
      capacity: '20/20',
      status: 'full',
      tags: ['Cardio', 'Advanced'],
    },
    {
      id: '3',
      time: '10:00 AM',
      title: 'Strength Conditioning',
      instructor: 'Alex Rodriguez',
      location: 'Weight Room',
      capacity: '8/15',
      status: 'available',
      tags: ['Strength', 'Intermediate'],
    },
  ];

  const testimonials = [
    {
      quote:
        'The gym has transformed my fitness journey. Amazing equipment and fantastic trainers!',
      author: 'Emma Wilson',
      role: 'Member',
      company: '3 months',
      rating: 5,
      highlighted: true,
    },
    {
      quote: 'Best gym experience ever. The community here is so supportive and motivating.',
      author: 'John Smith',
      role: 'Member',
      company: '6 months',
      rating: 5,
    },
    {
      quote:
        'Professional trainers, clean facilities, and diverse class options. Highly recommend!',
      author: 'Lisa Chen',
      role: 'Member',
      company: '1 year',
      rating: 4,
    },
  ];

  const pills = [
    { id: '1', label: 'Strength' },
    { id: '2', label: 'Cardio' },
    { id: '3', label: 'Flexibility' },
    { id: '4', label: 'Nutrition' },
    { id: '5', label: 'Recovery' },
  ];

  return (
    <main>
      {/* Header Section */}
      <Section gradient gradientDirection="to-b" py={24}>
        <Container size="3xl" centered>
          <Stack spacing={6} alignItems="center">
            <Box
              sx={{
                position: 'absolute',
                top: 20,
                right: 20,
              }}
            >
              <ThemeToggle />
            </Box>

            <SectionHeading
              title={APP_NAME}
              subtitle={APP_DESCRIPTION}
              variant="h1"
              highlighted
              animated
            />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ mt: 4 }}>
              <Button variant="default" size="lg" leftIcon={<FitnessCenterIcon />}>
                Get Started
              </Button>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </Stack>

            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ maxWidth: 500, textAlign: 'center' }}
            >
              Join thousands of members achieving their fitness goals with state-of-the-art
              equipment and expert guidance.
            </Typography>
          </Stack>
        </Container>
      </Section>

      {/* Stats Section */}
      <Section py={16}>
        <Container size="4xl">
          <SectionHeading
            title="Our Impact"
            subtitle="Real results from real members"
            align="center"
            animated
          />

          <Grid cols={3} gap={6} responsive className="mt-12">
            <StatCard
              label="Active Members"
              value="5,000+"
              icon={<PeopleIcon />}
              color="primary"
              trend={{ value: 25, isPositive: true }}
            />
            <StatCard
              label="Classes Per Week"
              value="120+"
              icon={<FitnessCenterIcon />}
              color="secondary"
              trend={{ value: 15, isPositive: true }}
            />
            <StatCard
              label="Member Satisfaction"
              value="98%"
              icon={<CheckCircleIcon />}
              color="success"
              trend={{ value: 8, isPositive: true }}
            />
          </Grid>
        </Container>
      </Section>

      {/* Features Section */}
      <Section py={16} gradient gradientDirection="to-r">
        <Container size="4xl">
          <SectionHeading
            title="Why Choose Us?"
            subtitle="Everything you need for your fitness journey"
            align="center"
            animated
          />

          <Grid cols={3} gap={6} responsive className="mt-12">
            <InfoCard
              title="State-of-the-Art Equipment"
              description="Latest fitness equipment and technology to support your training goals."
              icon="💪"
              elevated
              animated
            />
            <InfoCard
              title="Expert Trainers"
              description="Certified professionals ready to guide you through personalized workouts."
              icon="👨‍🏫"
              elevated
              animated
            />
            <InfoCard
              title="Supportive Community"
              description="Join a vibrant community of fitness enthusiasts and motivate each other."
              icon="🤝"
              elevated
              animated
            />
          </Grid>
        </Container>
      </Section>

      {/* Schedule Section */}
      <Section py={16}>
        <Container size="4xl">
          <SectionHeading
            title="Today's Schedule"
            subtitle="Check out our exciting classes"
            align="center"
            animated
          />

          <Box sx={{ mt: 12 }}>
            <ScheduleCard date="Monday, January 15, 2024" events={scheduleEvents} animated />
          </Box>
        </Container>
      </Section>

      {/* Testimonials Section */}
      <Section py={16} gradient>
        <Container size="4xl">
          <SectionHeading
            title="What Our Members Say"
            subtitle="Success stories from our community"
            align="center"
            animated
          />

          <Box sx={{ mt: 12 }}>
            <TestimonialGrid testimonials={testimonials} cols={2} gap={6} animated />
          </Box>
        </Container>
      </Section>

      {/* Tags/Pills Section */}
      <Section py={16}>
        <Container size="4xl">
          <SectionHeading
            title="Training Categories"
            subtitle="Explore our diverse class offerings"
            align="center"
            animated
          />

          <Box sx={{ mt: 12, display: 'flex', justifyContent: 'center' }}>
            <PillGroup items={pills} size="lg" className="flex-wrap gap-3" />
          </Box>
        </Container>
      </Section>

      {/* Button Showcase Section */}
      <Section py={16} gradient gradientDirection="to-r">
        <Container size="4xl">
          <SectionHeading
            title="Component Showcase"
            subtitle="Explore our reusable UI components"
            align="center"
            animated
          />

          <Box sx={{ mt: 12 }}>
            <Typography variant="h6" component="h3" className="mb-6 text-center font-bold">
              Button Variants
            </Typography>
            <Stack
              direction={{ xs: 'column', sm: 'row', md: 'row' }}
              spacing={3}
              justifyContent="center"
              flexWrap="wrap"
              sx={{ gap: 3 }}
            >
              <Button variant="default">Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="soft">Soft</Button>
              <Button variant="destructive">Destructive</Button>
            </Stack>

            <Typography variant="h6" component="h3" className="mb-6 mt-12 text-center font-bold">
              Button Sizes
            </Typography>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              justifyContent="center"
              className="flex-wrap gap-2"
            >
              <Button size="xs">Extra Small</Button>
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="xl">Extra Large</Button>
            </Stack>
          </Box>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section py={20}>
        <Container size="3xl" centered>
          <Stack spacing={6} alignItems="center" textAlign="center">
            <SectionHeading
              title="Ready to Start Your Fitness Journey?"
              subtitle="Join thousands of members transforming their lives"
              animated
            />
            <Button variant="default" size="lg">
              Join Now
            </Button>
          </Stack>
        </Container>
      </Section>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          py: 6,
          px: 4,
          borderTop: '1px solid',
          borderTopColor: 'divider',
          textAlign: 'center',
        }}
      >
        <Typography variant="body2" color="text.secondary">
          © 2024 {APP_NAME}. Built with Next.js, React, TypeScript, Tailwind CSS, MUI, Framer
          Motion, and CVA.
        </Typography>
      </Box>
    </main>
  );
}
