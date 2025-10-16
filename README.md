# Test Base Mini App

A test Base Mini App built with Next.js 15, React 19, and OnchainKit.

## Features

- ✨ Magical gradient theme (dark blue to purple with silver accents)
- 🎨 Multiple blockchain themes (Celo, Solana, Base, Coinbase)
- 📱 Mobile-first responsive design
- ⚡ Next.js 15 with App Router
- 🔗 OnchainKit integration
- 🎭 Theme preview page

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

Visit [http://localhost:3000/theme-preview](http://localhost:3000/theme-preview) to try different themes.

## Tech Stack

- Next.js 15.3.3
- React 19
- TypeScript 5
- Tailwind CSS 3.4.1
- OnchainKit 0.38.19
- Lucide React (icons)

## Project Structure

```
app/
├── components/
│   ├── Providers.tsx (OnchainKit + Theme providers)
│   └── ThemeProvider.tsx (Theme switching logic)
├── theme-preview/
│   └── page.tsx (Theme preview page)
├── layout.tsx (Root layout)
├── page.tsx (Home page)
└── globals.css (Tailwind + theme CSS variables)
```

## Themes

- **Default**: Magical gradient (blue to purple) with silver accents
- **Celo**: Black background with yellow accents
- **Solana**: Dark purple with magenta accents
- **Base**: Dark blue with Base blue accents
- **Coinbase**: Navy with Coinbase blue accents
