# Ecommerce App

A modern e‑commerce web application built with Next.js 14 (App Router) and TypeScript. It uses Tailwind CSS v4 for styling and Radix UI primitives for accessible, composable components.

## Tech Stack
- **Framework**: Next.js 14 (App Router) with React 18 and TypeScript
- **Styling**: Tailwind CSS v4, `tailwind-merge`, `tailwindcss-animate`
- **UI Primitives**: Radix UI (`@radix-ui/*`), `lucide-react`
- **Forms & Validation**: `react-hook-form`, `zod`, `@hookform/resolvers`
- **Data & Utils**: `swr`, `date-fns`, `recharts`, `embla-carousel-react`, `@vercel/analytics`

## Getting Started

### Prerequisites
- Node.js 18.17+ (or 20+ recommended)
- npm or pnpm

### Install dependencies
```bash
# with npm
npm install

# or with pnpm
pnpm install
```

### Run the development server
```bash
# with npm
npm run dev

# or with pnpm
pnpm dev
```
Then open http://localhost:3000 in your browser.

### Lint
```bash
# with npm
npm run lint

# or with pnpm
pnpm lint
```

### Build and start (production)
```bash
# build
npm run build
# start
npm run start

# or with pnpm
pnpm build
pnpm start
```

## Project Structure
Key paths only. See the repository for full details.
```
app/
  layout.tsx            # Root layout
  page.tsx              # Home page
  globals.css           # Global styles

  api/                  # API routes (app router)
  cart/                 # Cart page/route
  login/                # Auth login route
  order-success/        # Post‑checkout success route
  products/             # Product listing/details routes
  shop-lite/            # Alternate/experimental shop route

components/             # Reusable UI components
hooks/                  # Custom React hooks
lib/                    # Utilities/helpers
public/                 # Static assets
styles/                 # Additional style files
```

## Available Scripts
Defined in `package.json`:
- `dev`: run the Next.js dev server
- `build`: create an optimized production build
- `start`: start the production server
- `lint`: run Next.js/ESLint checks

## Environment Variables
If needed, create a `.env.local` in the project root. Example keys you might add (uncomment and adjust as your features require):
```
# NEXT_PUBLIC_API_BASE_URL=
# NEXT_PUBLIC_ANALYTICS=
```
Next.js automatically loads `.env.local` for local development.

## Styling
- Tailwind CSS v4 is configured via `postcss.config.mjs` and `tailwind` packages.
- Global styles live in `app/globals.css`.

## UI/Components
- Radix UI primitives are used across components (e.g., dialogs, popovers, menus, tabs).
- Icons via `lucide-react`.

## Data Fetching
- `swr` is available for client-side data fetching and caching.

## Charts, Carousel, and UX
- `recharts` for charts.
- `embla-carousel-react` for carousels.
- `sonner` for toasts/notifications.

## Validation & Forms
- Schema validation with `zod`.
- Forms with `react-hook-form` and `@hookform/resolvers` for Zod integration.

## Deployment
- Recommended: Vercel. This is a standard Next.js 14 app and deploys with zero config in most cases.
- Ensure environment variables are set in your host before deploying.

## Troubleshooting
- Delete `.next/` and re-run `npm run dev` if stale artifacts cause issues.
- Ensure your Node version satisfies the minimum requirement (18.17+). Use `nvm`/`fnm` to switch if needed.

## License
This project is private. Add your preferred license or keep proprietary.
