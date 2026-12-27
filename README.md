# MapleSky Travels Inc. - Website

A production-ready single-page Next.js 14 website for **MapleSky Travels Inc.** showcasing corporate retreats, luxury cruises, bespoke family vacations, industry credentials, featured destinations, client testimonials, and inquiry capture.

## Features

- **Single-Page Travel Showcase**: Hero, Services, Why Choose Us / Trust, Featured Destinations, Client Reviews & Office Map, and Quote/Waitlist CTA
- **Circle Reveal Navigation**: Full-screen `clip-path: circle()` menu blooming directly from the menu toggle button (desktop & mobile)
- **Airplane Track Scroll Progress**: Gliding airplane icon and brand-red flight trail synced to scroll position across the top of the viewport
- **Scramble Text Animation**: Departure-board style character scramble reveal on the hero welcome header
- **Scroll-Reveal ("Curtain") Footer**: Sticky footer uncovered smoothly as the main page content scrolls up
- **Cream & Brand Red Theme**: Consistent `#F7F3E9` cream and `#D32F2F` brand red visual identity
- **Tech Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion
- **SEO & Accessibility**: Full metadata, OpenGraph/Twitter tags, ARIA labels, keyboard navigation, and `prefers-reduced-motion` support

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/sambasnet/maplesky-web.git
cd maplesky-web

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website locally.

## Deployment

### Vercel (Recommended)

1. Push to a GitHub repository
2. Import project on [vercel.com](https://vercel.com)
3. Vercel auto-detects Next.js settings
4. Add environment variables in Vercel dashboard
5. Deploy

Or use Vercel CLI:

```bash
npm i -g vercel
vercel
```

### Hostinger

1. Connect GitHub repository to Hostinger
2. Set build command: `npm run build`
3. Set output directory: `.next`
4. Configure environment variables in Hostinger panel

### GitHub Actions (Custom Server)

```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - run: npm start
```

## API Routes

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/subscribe` | POST | Email / quote list subscription |
| `/api/chat` | POST | Chat placeholder |

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SITE_URL` | Site URL for metadata | Yes |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console | No |
| `MAILCHIMP_API_KEY` | Email service | No |
| `DATABASE_URL` | Database connection | No |

## Project Structure

```
.
├── app/
│   ├── api/
│   │   ├── subscribe/route.ts
│   │   ├── chat/route.ts
│   │   └── health/route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AirplaneScrollProgress.tsx
│   ├── Navbar.tsx
│   ├── Logo.tsx
│   ├── Hero.tsx
│   ├── ScrambleText.tsx
│   ├── Services.tsx
│   ├── TrustSection.tsx
│   ├── Destinations.tsx
│   ├── ReviewsMap.tsx
│   ├── CtaSection.tsx
│   └── Footer.tsx
├── lib/
│   └── utils.ts
├── public/
│   ├── MapleSky-logonew.svg
│   ├── bali-resort.jpg
│   ├── corporate-retreat.jpg
│   ├── luxury-cruise.jpg
│   └── swiss-alps.jpg
├── .env.example
├── next.config.js
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vercel.json
```

## Performance

- Lighthouse Performance: 95+
- Core Web Vitals optimized
- Font optimization with `next/font`
- Security headers configured

## License

Private - All rights reserved
