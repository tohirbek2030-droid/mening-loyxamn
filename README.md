# Teamify Dashboard — Next.js

Production-ready dashboard built with **Next.js 14 App Router**, **TypeScript**, **Tailwind CSS**, and **Recharts**.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser
open http://localhost:3000
```

## 📁 Project Structure

```
teamify-next/
├── app/
│   ├── globals.css          # CSS variables (light + dark themes)
│   ├── layout.tsx           # Root layout with ThemeProvider + Fonts
│   └── page.tsx             # Dashboard page
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx      # Navigation sidebar
│   │   └── Header.tsx       # Top header with theme toggle
│   ├── dashboard/
│   │   ├── TeamsStrength.tsx    # Bar chart
│   │   ├── Employees.tsx        # Donut chart
│   │   ├── StatsCards.tsx       # Stat cards (Top 10, 26, 500)
│   │   ├── ProjectDeliveries.tsx # Area chart
│   │   └── Notifications.tsx    # Notification list
│   └── ui/
│       ├── ThemeProvider.tsx    # next-themes wrapper
│       └── ThemeToggle.tsx      # Light / Dark / System toggle
├── lib/
│   ├── utils.ts             # cn(), formatNumber(), formatPercent()
│   ├── theme.ts             # Design tokens & color constants
│   └── data.ts              # Mock data
├── tailwind.config.ts       # Full Tailwind theme extension
├── tsconfig.json
└── package.json
```

## 🎨 Theming

The project supports **Light**, **Dark**, and **System** themes via `next-themes`.

Theme is controlled by CSS custom properties in `app/globals.css`:

```css
:root { /* Light theme */ }
.dark { /* Dark theme */ }
```

Toggle in the Header switches between all 3 modes.

## 📦 Libraries Used

| Library | Purpose |
|---|---|
| `next` 14 | Framework (App Router) |
| `react` 18 | UI |
| `typescript` | Type safety |
| `tailwindcss` | Utility-first styling |
| `next-themes` | Dark/Light/System theme management |
| `recharts` | Charts (Bar, Pie, Area) |
| `lucide-react` | Icons |
| `clsx` + `tailwind-merge` | Conditional class merging (`cn()`) |
| `class-variance-authority` | Component variant management |
