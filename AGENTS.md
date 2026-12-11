# AGENTS.md

## Project Commands

```bash
# Development
npm run dev            # use this; dev:turbo is not the supported path

# Build + run
npm run build
npm run build:analyze
npm run start

# Quality + checks
npm run lint
npx tsc --noEmit
npm test

# Performance + assets
npm run performance
npm run optimize-images
npm run lighthouse
```

## Environment Variables

- The resume PDF is public through `/api/resume/file`; no password environment variable is required.
- `NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS`: Set `true`/`false` to control Vercel Web Analytics in production on Vercel; defaults to `true`.
- `NEXT_PUBLIC_ENABLE_SPEED_INSIGHTS`: Set `true`/`false` to control Vercel Speed Insights in production on Vercel; defaults to `true`.
- `NEXT_PUBLIC_GA_ID`: Optional Google Analytics measurement ID.
- `NEXT_PUBLIC_ENABLE_GA`: Set `true` to enable Google Analytics in production when `NEXT_PUBLIC_GA_ID` is present; defaults to `false`.

## Notes

- Node.js 22.14 (see `.nvmrc`).
- `PRODUCT.md` and `design.md` are the source of truth for brand, audience and design tokens.
- `npm run lighthouse` expects a server at `http://localhost:3000`.

## TODO

- None.
