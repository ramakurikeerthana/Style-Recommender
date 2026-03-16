# AI Fashion Store — "AURA"

## Overview

A full-stack AI-powered fashion e-commerce website built with React + Vite (frontend), Express 5 (backend), and PostgreSQL (database). Features an AI outfit recommendation system powered by Replit AI Integrations (OpenAI).

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS + Shadcn UI + Framer Motion
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **AI**: Replit AI Integrations (OpenAI gpt-5-mini)
- **Build**: esbuild (CJS bundle)

## Features

- Home / landing page with hero banner and featured collections
- Shop page with product grid and filtering (category, gender, price, search)
- Product detail page with image gallery, size/color selection, add to cart
- Ratings & reviews system
- User profile with style preference form
- Shopping cart with quantity controls
- Checkout flow with shipping form
- Order confirmation
- AI Stylist page — enter occasion/weather/mood → get AI outfit recommendations

## Architecture

- Session-based (no auth) — UUID stored in localStorage identifies users for cart and profile
- API contract defined in `lib/api-spec/openapi.yaml` (OpenAPI 3.1)
- Codegen generates React Query hooks and Zod schemas

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   │   └── src/routes/     # products, profile, cart, orders, reviews, recommendations
│   └── fashion-store/      # React + Vite frontend
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   ├── db/                 # Drizzle ORM schema + DB connection
│   │   └── src/schema/     # products, users, cart, orders, reviews
│   └── integrations-openai-ai-server/  # OpenAI AI client
├── scripts/
│   └── src/seed.ts         # Database seed script (16 products + reviews)
└── ...config files
```

## Database Schema

- `products` — fashion products with images, sizes, colors, tags
- `user_profiles` — user preferences (styles, colors, gender, size, budget)
- `cart_items` — shopping cart linked to session
- `orders` — placed orders
- `reviews` — product ratings and reviews

## Commands

- `pnpm --filter @workspace/api-server run dev` — start API server
- `pnpm --filter @workspace/fashion-store run dev` — start frontend
- `pnpm --filter @workspace/db run push` — push DB schema changes
- `pnpm --filter @workspace/scripts run seed` — seed the database
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API client/Zod schemas

## Environment Variables

- `DATABASE_URL` — PostgreSQL connection string (auto-provisioned by Replit)
- `AI_INTEGRATIONS_OPENAI_BASE_URL` — Replit AI proxy base URL
- `AI_INTEGRATIONS_OPENAI_API_KEY` — Replit AI API key
- `PORT` — assigned per service by Replit
