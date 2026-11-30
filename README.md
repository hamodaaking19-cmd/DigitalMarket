# JAHEZ - Digital Products Marketplace

## Project Overview
JAHEZ is a global digital products marketplace platform enabling users to browse, purchase, and download digital products such as templates, files, and educational content.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Database**: Supabase PostgreSQL
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Deployment**: Vercel

## Getting Started

### Prerequisites
- Node.js 20+
- npm or pnpm
- Supabase account
- Vercel account

### Installation
1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables (.env.local)
4. Run development server: `npm run dev`

### Environment Variables
Create `.env.local` with:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- Stripe/PayPal keys (when ready)

## Project Structure
- `app/` - Next.js 14 App Router pages
- `components/` - React components
- `lib/` - Utility functions and Supabase clients
- `hooks/` - Custom React hooks
- `styles/` - Global styles and Tailwind config
- `types/` - TypeScript type definitions

## Database
- Supabase PostgreSQL with RLS policies
- Migrations managed via Supabase CLI
- Row-level security enabled on all tables

## Payment Integration
- Stripe (primary)
- PayPal (fallback)
- Lemon Squeezy (alternative)
- Webhooks for payment verification

## Key Features
- User authentication (email/password, Google)
- Product catalog with categories and filters
- Shopping cart and checkout
- Secure file delivery via signed URLs
- Admin dashboard for product/order management
- Multi-currency support (USD, EUR, GBP, JOD)
- Multi-language support (EN, AR)
- Dark/Light mode
- Responsive design (mobile-first)

## Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run linting
- `npm run db:gen` - Generate Supabase types
- `npm run db:migrate` - Run database migrations