# Deployment Guide

## Frontend (Vercel)

1. Import `frontend` directory as a Vercel project.
2. Set build command: `npm run build`.
3. Set output defaults for Next.js.
4. Configure env vars:
   - `NEXT_PUBLIC_API_URL`
   - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
5. Deploy.

## Backend (Railway or Render)

1. Import `backend` directory.
2. Provision PostgreSQL.
3. Add environment variables from `.env.example`.
4. Set start command to:
   ```bash
   npm install && npx prisma generate && npx prisma migrate deploy && npm run build && npm run start
   ```
5. Ensure CORS `FRONTEND_URL` points to the Vercel domain.

## Stripe + Google APIs

- Stripe: create secret and publishable keys and webhook endpoint (optional future extension).
- Google login: enable OAuth consent and add frontend domain as authorized origin.
- Google Maps: enable JavaScript and Directions APIs for tracking widgets.

## Production Checklist

- [ ] Rotate JWT secret.
- [ ] Set strong DB credentials.
- [ ] Add structured logging + tracing.
- [ ] Add background jobs for push notifications.
- [ ] Add Stripe webhook signature verification.
- [ ] Configure CDN for uploaded list images.
