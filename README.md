# Delifery - Community Grocery Delivery Platform

Delifery is a full-stack, production-ready starter for a community-based grocery and item delivery platform.

## Monorepo Structure

- `frontend/` - Next.js (React + TypeScript + Tailwind + Framer Motion)
- `backend/` - Node.js + Express + Prisma + PostgreSQL + JWT/Google auth + Stripe + Google Maps hooks
- `docs/` - deployment and architecture documentation

## Quick Start

### 1) Backend

```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

API runs at `http://localhost:4000`.

### 2) Frontend

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

App runs at `http://localhost:3000`.

## Key Features Included

- Customer, Courier, and Admin role support
- Grocery request creation with list + photo upload metadata
- Courier marketplace for nearby jobs
- Order tracking with map widget placeholder + status timeline
- Checkout flow with Stripe intent endpoint
- JWT auth and Google OAuth callback scaffolding
- Prisma schema with all requested models:
  - Users, Orders, OrderItems, Stores, Couriers, Payments, Reviews
- Responsive modern white UI with rounded cards, shadows, and motion transitions

For complete setup and deployment instructions, see `docs/deployment.md`.
