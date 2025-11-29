# Theming System & UI Kit Documentation

This project implements a comprehensive theming system that bridges Tailwind CSS tokens with Material-UI (MUI), featuring light/dark modes, an athletic brand color palette, and a reusable UI component kit.

## 🎨 Theme Architecture

### Color Palette (Athletic Brand)

The theming system uses a professional athletic brand color scheme:

- **Primary (Electric Blue)**: `#0369A1` - Primary CTAs and interactive elements
- **Secondary (Vibrant Orange)**: `#F97316` - Accents and energy
- **Accent (Lime Green)**: `#22C55E` - Success and achievements
- **Neutral Grays**: Complete scale from 50 to 900 for flexibility
- **Status Colors**: Success, Warning, Error, Info

### Light & Dark Modes

Both MUI and Tailwind themes support seamless light/dark mode switching:

```typescript
// lib/theme.ts exports both themes
export const lightTheme = createAthleticTheme('light');
export const darkTheme = createAthleticTheme('dark');
```

Theme preference is:

1. Stored in localStorage (`theme-mode`)
2. Falls back to system preference via `prefers-color-scheme` media query
3. Applied via `data-theme` attribute on the HTML root

## 🎯 Theme Context & Toggle

### ThemeContext

Located at `contexts/theme-context.tsx`, provides:

- `mode`: Current theme mode ('light' or 'dark')
- `toggleTheme()`: Switches between light and dark modes
- `setTheme(mode)`: Sets specific theme mode

### ThemeToggle Component

A reusable theme toggle button with Framer Motion animations:

```typescript
import { ThemeToggle } from '@/components/ui';

export default function Header() {
  return <ThemeToggle tooltipPlacement="bottom" size="medium" />;
}
```

## 🧩 Reusable UI Kit Components

All components support:

- Strong TypeScript props with full type safety
- ARIA attributes for accessibility
- Framer Motion animations for enter/hover states
- Responsive design with Tailwind utilities
- Dark mode support

### Button Component

Enhanced button with variants, sizes, and animations:

```typescript
import { Button } from '@/components/ui';
import SendIcon from '@mui/icons-material/Send';

export function Example() {
  return (
    <>
      {/* Variants */}
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="soft">Soft</Button>
      <Button variant="destructive">Delete</Button>

      {/* Sizes */}
      <Button size="xs">XS</Button>
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">XL</Button>

      {/* With Icons */}
      <Button leftIcon={<SendIcon />}>Send</Button>
      <Button rightIcon={<SendIcon />}>Send Now</Button>

      {/* Full Width */}
      <Button fullWidth>Full Width</Button>

      {/* Disabled Animation */}
      <Button animated={false}>No Animation</Button>
    </>
  );
}
```

**Variants**: default, secondary, outline, ghost, link, soft, destructive  
**Sizes**: xs, sm, default, lg, xl, icon, icon-sm, icon-lg

### SectionHeading Component

Prominent section titles with optional highlight and animations:

```typescript
import { SectionHeading } from '@/components/ui';

export function Section() {
  return (
    <SectionHeading
      title="Our Impact"
      subtitle="Real results from real members"
      variant="h2"
      highlighted={true}
      align="center"
      animated={true}
    />
  );
}
```

**Props**:

- `title`: Main heading text
- `subtitle`: Optional subtitle
- `variant`: 'h1' | 'h2' | 'h3' (default: 'h2')
- `highlighted`: Apply gradient effect to title
- `align`: 'left' | 'center' | 'right' (default: 'center')
- `animated`: Enable Framer Motion animations (default: true)

### StatCard Component

Display metrics with trends and icons:

```typescript
import { StatCard } from '@/components/ui';
import PeopleIcon from '@mui/icons-material/People';

export function Stats() {
  return (
    <StatCard
      label="Active Members"
      value="5,000+"
      unit="members"
      icon={<PeopleIcon />}
      color="primary"
      trend={{ value: 25, isPositive: true }}
      animated={true}
    />
  );
}
```

**Props**:

- `label`: Card label/title
- `value`: Main metric value
- `unit`: Optional unit suffix
- `icon`: React node for icon
- `trend`: Optional { value: number, isPositive: boolean }
- `color`: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
- `animated`: Enable animations (default: true)

### InfoCard Component

Flexible card for displaying information with optional images:

```typescript
import { InfoCard } from '@/components/ui';

export function Features() {
  return (
    <InfoCard
      title="Expert Trainers"
      description="Certified professionals ready to guide you"
      icon="👨‍🏫"
      elevated={true}
      animated={true}
      clickable={true}
      onClick={() => console.log('clicked')}
    />
  );
}
```

**Props**:

- `title`: Card title
- `description`: Card description
- `icon`: Icon or emoji
- `image`: Optional image URL
- `imageAlt`: Alt text for image
- `footer`: Optional footer content
- `elevated`: Apply shadow (default: false)
- `animated`: Enable animations (default: true)
- `clickable`: Show hover effects (default: false)
- `onClick`: Click handler

### ScheduleCard Component

Display scheduled events or classes:

```typescript
import { ScheduleCard, type ScheduleEvent } from '@/components/ui';

export function Schedule() {
  const events: ScheduleEvent[] = [
    {
      id: '1',
      time: '06:00 AM',
      title: 'Morning Yoga',
      instructor: 'Sarah Johnson',
      location: 'Studio A',
      capacity: '12/20',
      status: 'available',
      tags: ['Yoga', 'Beginner'],
      onClick: () => console.log('booked'),
    },
  ];

  return (
    <ScheduleCard
      date="Monday, January 15, 2024"
      events={events}
      animated={true}
      compact={false}
    />
  );
}
```

**ScheduleEvent**:

- `id`: Unique identifier
- `time`: Event time (e.g., "06:00 AM")
- `title`: Event name
- `instructor`: Instructor name (optional)
- `location`: Event location (optional)
- `capacity`: Capacity string (optional)
- `status`: 'available' | 'full' | 'cancelled' (optional)
- `tags`: Array of tag strings (optional)
- `onClick`: Event handler (optional)

### TestimonialBlock & TestimonialGrid

Display customer testimonials with ratings:

```typescript
import { TestimonialBlock, TestimonialGrid } from '@/components/ui';

export function Testimonials() {
  return (
    <TestimonialBlock
      quote="Life-changing experience!"
      author="Emma Wilson"
      role="Member"
      company="3 months"
      rating={5}
      highlighted={true}
      animated={true}
    />
  );
}

export function TestimonialsGrid() {
  const testimonials = [
    {
      quote: "...",
      author: "Person 1",
      rating: 5,
    },
    // ...
  ];

  return (
    <TestimonialGrid
      testimonials={testimonials}
      cols={2}
      gap={4}
      animated={true}
    />
  );
}
```

**Props**:

- `quote`: Testimonial text
- `author`: Author name
- `role`: Optional role/title
- `company`: Optional company/duration
- `avatar`: Optional avatar image URL
- `rating`: Optional 1-5 rating
- `highlighted`: Highlight this testimonial (default: false)
- `animated`: Enable animations (default: true)

### Pill/PillGroup Components

Tag/chip-like components for categorization:

```typescript
import { Pill, PillGroup } from '@/components/ui';

export function Tags() {
  return (
    <>
      <Pill label="Strength" variant="default" size="md" />
      <Pill label="Cardio" variant="outline" size="md" />
      <Pill label="Yoga" variant="soft" size="md" />

      <PillGroup
        items={[
          { id: '1', label: 'Strength', onClick: () => {} },
          { id: '2', label: 'Cardio' },
        ]}
        size="lg"
      />
    </>
  );
}
```

**Pill Props**:

- `label`: Chip label
- `variant`: 'default' | 'outline' | 'soft' (default: 'default')
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `color`: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
- `leftIcon`: Left icon
- `rightIcon`: Right icon

### Container Component

Responsive width container with centering:

```typescript
import { Container } from '@/components/ui';

export function Layout() {
  return (
    <Container size="4xl" centered={true}>
      {/* Content */}
    </Container>
  );
}
```

**Sizes**: sm, md, lg, xl, 2xl, 3xl, 4xl, 5xl, 6xl, full

### Grid Component

CSS Grid layout with responsive columns:

```typescript
import { Grid } from '@/components/ui';

export function CardGrid() {
  return (
    <Grid cols={3} gap={6} responsive={true}>
      <Card />
      <Card />
      <Card />
    </Grid>
  );
}
```

**Props**:

- `cols`: 1 | 2 | 3 | 4 | 6 | 12 (default: 3)
- `gap`: Spacing between items (default: 4)
- `responsive`: Enable responsive cols (default: true)
- `autoFlow`: 'row' | 'column' | 'dense' (default: 'row')
- `alignItems`: 'start' | 'center' | 'end' | 'stretch' (default: 'stretch')
- `justifyItems`: 'start' | 'center' | 'end' | 'stretch' (default: 'start')

### Section Component

Semantic section wrapper with optional gradient:

```typescript
import { Section } from '@/components/ui';

export function Page() {
  return (
    <Section py={16} gradient gradientDirection="to-r">
      {/* Section content */}
    </Section>
  );
}
```

**Props**:

- `py`: Vertical padding (0, 4, 8, 12, 16, 20, 24, 32)
- `px`: Horizontal padding (4, 6, 8, 12)
- `fullWidth`: Remove padding (default: false)
- `gradient`: Enable gradient background (default: false)
- `gradientDirection`: 'to-r' | 'to-b' | 'to-br' (default: 'to-r')

## 🌓 Using Themes in Components

### Accessing Theme Values

In MUI components, use the `useTheme` hook:

```typescript
import { useTheme } from '@mui/material';

export function Component() {
  const theme = useTheme();

  return (
    <Box sx={{
      color: theme.palette.primary.main,
      backgroundColor: theme.palette.background.default,
    }}>
      Content
    </Box>
  );
}
```

### Tailwind Dark Mode

Tailwind automatically responds to the `data-theme` attribute:

```tsx
// In CSS/Tailwind classes
<div className="bg-white dark:bg-gray-900">Light background in light mode, dark in dark mode</div>
```

### CSS Variables

Theme colors are also available as CSS variables:

```css
:root {
  --color-primary: #0369a1;
  --color-secondary: #f97316;
  --color-accent: #22c55e;
  /* ... */
}

html[data-theme='dark'] {
  --color-primary: #0ea5e9;
  --color-secondary: #fb923c;
  --color-accent: #4ade80;
  /* ... */
}
```

Usage in CSS:

```css
.button {
  background-color: var(--color-primary);
  color: var(--color-text);
}
```

## 📱 Responsive Design

All components support responsive design through Tailwind breakpoints:

```typescript
<Grid cols={1} responsive className="md:cols-2 lg:cols-3">
  {/* Cards */}
</Grid>
```

Responsive Container sizes automatically adjust padding on mobile.

## ♿ Accessibility

Components include ARIA attributes by default:

- Buttons have proper `aria-label` for icon-only variants
- Testimonials include `aria-label` for avatars
- Schedule cards use semantic HTML and proper heading hierarchy
- All interactive elements are keyboard accessible
- Color contrast meets WCAG AA standards

## 🎬 Animations with Framer Motion

All components include optional Framer Motion animations:

- **Enter animations**: Fade in, slide in, or scale in
- **Hover animations**: Scale up, lift (translateY), color transitions
- **Scroll animations**: Trigger animations on viewport entry
- **Staggered animations**: Sequenced animations for lists

Disable animations globally per component via `animated={false}` prop.

## 📦 Component Exports

All components are exported from `@/components/ui`:

```typescript
export {
  // Buttons
  Button,
  buttonVariants,
  // Typography
  SectionHeading,
  // Cards
  StatCard,
  InfoCard,
  ScheduleCard,
  // Testimonials
  TestimonialBlock,
  TestimonialGrid,
  // Chips/Tags
  Pill,
  PillGroup,
  // Theme
  ThemeToggle,
  // Layout
  Container,
  Grid,
  Section,
} from '@/components/ui';
```

## 🚀 Quick Start

1. **Wrap your app with providers**:

```typescript
// app/layout.tsx
import { ThemeProvider } from '@/contexts/theme-context';
import { MuiTheme } from '@/components/providers/theme-provider';

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <MuiTheme>
            {children}
          </MuiTheme>
        </ThemeProvider>
      </body>
    </html>
  );
}
```

2. **Add ThemeToggle to your header/navbar**:

```typescript
import { ThemeToggle } from '@/components/ui';

export function Header() {
  return (
    <header>
      {/* Other header content */}
      <ThemeToggle />
    </header>
  );
}
```

3. **Build with UI components**:

```typescript
import { Container, Section, Grid, Button, StatCard } from '@/components/ui';

export function Home() {
  return (
    <Section py={16} gradient>
      <Container size="4xl">
        <Grid cols={3} gap={6}>
          <StatCard label="Users" value="1,000+" color="primary" />
          <StatCard label="Revenue" value="$50K" color="secondary" />
          <StatCard label="Engagement" value="94%" color="success" />
        </Grid>
      </Container>
    </Section>
  );
}
```

## 🎓 Best Practices

1. **Always use TypeScript props** for full IDE autocomplete
2. **Test in both light and dark modes** to ensure proper contrast
3. **Use semantic HTML** with proper heading hierarchy
4. **Include ARIA labels** for accessibility
5. **Leverage animations** but ensure `prefers-reduced-motion` is respected
6. **Use responsive props** for mobile-first design
7. **Follow the athletic brand colors** for consistency

## 📚 Additional Resources

- [Material-UI Documentation](https://mui.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [CVA Documentation](https://cva.style/)
- [Web Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)
