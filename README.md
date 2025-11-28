# Sport Gym

A modern fitness application built with Next.js 15, React 19, and TypeScript.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **React:** React 19 with strict mode
- **TypeScript:** Strict mode enabled
- **Styling:**
  - Tailwind CSS
  - Material UI (MUI) v6 with Emotion
  - CSS custom properties for theming
- **Animation:** Framer Motion
- **Utilities:** class-variance-authority (CVA), clsx
- **Code Quality:**
  - ESLint with Next.js config
  - Prettier with Tailwind plugin
  - Husky for git hooks
  - lint-staged for pre-commit checks
- **Fonts:** Inter (body) and Poppins (headings) from Google Fonts
- **Icons:** Material UI Icons

## Project Structure

```
sport-gym/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   └── not-found.tsx      # 404 page
├── components/            # React components
│   ├── providers/         # Context providers
│   └── ui/                # UI components (CVA-based)
├── data/                  # Data constants and types
├── lib/                   # Utility functions and configs
│   ├── fonts.ts          # Font configurations
│   ├── theme.ts          # MUI theme configuration
│   └── utils.ts          # Utility functions
├── styles/                # Global styles
│   └── globals.css       # Global CSS with Tailwind
└── ...config files
```

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm 10.x or higher

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

### Other Commands

- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run type-check` - Run TypeScript compiler checks

## Features

- ✅ Next.js 15 with App Router
- ✅ React 19 in strict mode
- ✅ TypeScript with strict type checking
- ✅ Tailwind CSS with custom color palette
- ✅ Material UI with Emotion styling
- ✅ Framer Motion for smooth animations
- ✅ Class Variance Authority for variant-based components
- ✅ Google Fonts (Inter & Poppins)
- ✅ Material UI Icons
- ✅ ESLint and Prettier configured
- ✅ Husky git hooks with lint-staged
- ✅ Path aliases configured (@/ prefix)

## Custom Palette

The project uses a custom color palette:

- **Primary:** Sky blue shades
- **Secondary:** Pink shades
- **Accent:** Yellow shades

Colors are defined in `tailwind.config.ts` and can be used with Tailwind classes or MUI components.

## Development Guidelines

- All new components should use TypeScript
- Follow the existing code style (enforced by ESLint/Prettier)
- Use the `cn()` utility from `@/lib/utils` for conditional classes
- Use CVA for variant-based components
- Place reusable components in `components/ui/`
- Place data/constants in `data/`

## License

Private
