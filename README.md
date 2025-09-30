# CryptoTracker

A modern cryptocurrency tracking website built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui components. Features real-time data from the CoinGecko API.

## Features

- 📊 Real-time cryptocurrency prices and market data
- 🔍 Search and filter cryptocurrencies
- 📈 Market statistics (total market cap, 24h volume, BTC dominance)
- 📱 Responsive design
- ⚡ Fast loading with Next.js 14
- 🎨 Modern UI with shadcn/ui components

## Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Data Source**: CoinGecko API (free, no API key required)
- **Icons**: Lucide React

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                 # Next.js app directory
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   ├── crypto-table.tsx
│   ├── market-stats.tsx
│   └── search-bar.tsx
├── lib/                # Utility functions
├── types/              # TypeScript type definitions
└── public/             # Static assets
```

## API

This project uses the free CoinGecko API:
- Market data: `/coins/markets`
- Global stats: `/global`

No API key required for basic usage.

## Deployment

Deploy easily on Vercel:

```bash
npm run build
```

The app is ready for production deployment on any platform that supports Next.js.