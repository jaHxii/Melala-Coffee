# Melala Coffee Wesen

Official website for Melala Coffee — an Ethiopian coffee house in Wesen, Addis Ababa. Browse the menu, check business hours, place pickup orders, and find our location.

## Tech Stack

- [Next.js](https://nextjs.org) (App Router) with TypeScript
- [Tailwind CSS](https://tailwindcss.com) for styling
- Google Analytics 4 for visitor insights

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command         | Description                        |
| --------------- | ---------------------------------- |
| `npm run dev`   | Start the development server       |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build         |
| `npm run lint`  | Run ESLint                         |

## Configuration

Analytics is disabled unless a tracking ID is provided. To enable Google Analytics in production, create a `.env.local` file:

```bash
NEXT_PUBLIC_GA_TRACKING_ID=G-XXXXXXXXXX
```

## Project Structure

```
src/
  app/          # Routes: home, menu, order, about, location
  components/   # UI components grouped by feature
  data/         # Business info, menu items, hours
  lib/          # Analytics helpers
  utils/        # Validation and performance utilities
public/         # Images and static assets
```

## Deployment

The site builds to fully static pages and can be deployed to any Node.js host or platform such as [Vercel](https://vercel.com):

```bash
npm run build
npm run start
```
