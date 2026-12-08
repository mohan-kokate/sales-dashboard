# Sales Analytics Dashboard (Next.js 15 + Atomic Design)

A responsive sales visualization dashboard displaying monthly retail sales, profit, and order metrics for **2022, 2023, and 2024**, built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Recharts** following **Atomic Design** principles.

## What Was Built
- **Atomic Design Architecture**:
  - `src/components/atoms`: `Button`, `Input`, `Card`, `Badge`
  - `src/components/molecules`: `YearSelector`, `ChartTypeSelector`, `ThresholdFilter`, `StatCard`
  - `src/components/organisms`: `SalesChartWidget`
  - `src/components/templates`: `DashboardTemplate`
- **Dedicated Dashboard Page**: Built at `/dashboard` (`src/app/dashboard/page.tsx`) with `/` automatically redirecting to `/dashboard`.
- **Multiple Chart Types**: Switch seamlessly between **Bar**, **Line**, and **Pie** charts powered by Recharts.
- **Custom Filter Input**: Dynamically filter monthly sales records using a custom minimum sales threshold input.
- **API Integration**: Fetches yearly Kaggle-style retail sales data from a Next.js Route Handler (`/api/sales?year=2024`).

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open the dashboard**:
   Visit [http://localhost:3000/dashboard](http://localhost:3000/dashboard) in your browser.

4. **Production build**:
   ```bash
   npm run build
   npm start
   ```
