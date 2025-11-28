'use client';

import { motion } from 'framer-motion';
import { Button as MuiButton, Typography, Container, Box, Stack } from '@mui/material';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import SportsGymnasticsIcon from '@mui/icons-material/SportsGymnastics';
import { Button } from '@/components/ui/button';
import { APP_NAME, APP_DESCRIPTION } from '@/data/constants';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      <Container maxWidth="lg">
        <Box sx={{ py: 8 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Stack spacing={4} alignItems="center" textAlign="center">
              <Typography
                variant="h1"
                component="h1"
                sx={{ fontSize: { xs: '2.5rem', md: '4rem' } }}
              >
                {APP_NAME}
              </Typography>

              <Typography variant="h5" component="p" color="text.secondary" sx={{ maxWidth: 600 }}>
                {APP_DESCRIPTION}
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}>
                <MuiButton
                  variant="contained"
                  color="primary"
                  size="large"
                  startIcon={<FitnessCenterIcon />}
                >
                  Get Started
                </MuiButton>
                <MuiButton variant="outlined" color="primary" size="large">
                  Learn More
                </MuiButton>
              </Stack>

              <Box sx={{ mt: 8, width: '100%' }}>
                <Typography variant="h4" component="h2" gutterBottom>
                  Tailwind + CVA Components
                </Typography>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2}
                  justifyContent="center"
                  sx={{ mt: 3 }}
                >
                  <Button variant="default" size="lg">
                    Primary Button
                  </Button>
                  <Button variant="secondary" size="lg">
                    Secondary Button
                  </Button>
                  <Button variant="outline" size="lg">
                    Outline Button
                  </Button>
                </Stack>
              </Box>

              <Box sx={{ mt: 8, width: '100%' }}>
                <Typography variant="h4" component="h2" gutterBottom>
                  Framer Motion Animations
                </Typography>
                <Stack
                  direction={{ xs: 'column', md: 'row' }}
                  spacing={4}
                  justifyContent="center"
                  sx={{ mt: 4 }}
                >
                  {[
                    { icon: <FitnessCenterIcon sx={{ fontSize: 48 }} />, label: 'Strength' },
                    { icon: <DirectionsRunIcon sx={{ fontSize: 48 }} />, label: 'Cardio' },
                    { icon: <SportsGymnasticsIcon sx={{ fontSize: 48 }} />, label: 'Flexibility' },
                  ].map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.2, duration: 0.5 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Box
                        sx={{
                          p: 4,
                          borderRadius: 2,
                          bgcolor: 'primary.50',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: 2,
                          cursor: 'pointer',
                          minWidth: 200,
                        }}
                      >
                        {item.icon}
                        <Typography variant="h6">{item.label}</Typography>
                      </Box>
                    </motion.div>
                  ))}
                </Stack>
              </Box>

              <Box sx={{ mt: 8 }}>
                <Typography variant="body1" color="text.secondary">
                  Built with Next.js 15, React 19, TypeScript, Tailwind CSS, Material UI, Framer
                  Motion, and CVA
                </Typography>
              </Box>
            </Stack>
          </motion.div>
        </Box>
      </Container>
    </main>
  );
}
