## nextjs-ecom

This is a small e-commerce demo built with Next.js (App Router), React, Tailwind CSS and React Query.
## Lighthouse score

Lighthouse scores for the demo (screenshot included):

- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 100

![Lighthouse score](public/score.png)
## Project structure (short)

- `app/` - Next.js App Router pages and server components. Contains `page.tsx`, product pages and API routes under `app/api`.
- `components/` - UI and feature components (layout, product list, product detail, header, cart, etc.).
- `hooks/` - Custom React hooks and data-fetching helpers (uses `@tanstack/react-query`).
- `lib/` - Small helpers, mock data and i18n utilities.
- `schemas/` - Zod schemas and TypeScript types for API responses and product shapes.
- `public/` - Static assets (including the Lighthouse screenshot `public/score.png`).
- `store/`, `types/` - client state (cart) and shared types.

Files you will likely look at first:

- `app/page.tsx` - Home page; server-prefetches product list and hydrates React Query state.
- `app/products/[id]/page.tsx` - Product detail page generated statically from local mock data.
- `app/api/products/route.ts` - API route that returns paginated mock products.
- `hooks/use-products.ts` and `hooks/use-product.ts` - React Query hooks used by the UI.

## Data fetching strategy (why this approach)

This project uses a mix of server-side prefetching, client-side hydration, and static generation where it makes sense:

- Product list (home): The home page (`app/page.tsx`) is a server component that prefetches the product list using React Query's `prefetchInfiniteQuery`. The fetch used by `hooks/fetchProducts` sets `cache: 'no-store'`, which forces fresh data on each request. This gives the UX benefit of server-side rendering (fast first contentful paint and SEO-friendly HTML) while still providing hydrated client-side React Query behavior (infinite scroll and caching) via `HydrationBoundary`.

  Why this choice: the product listing is dynamic and needs to reflect changes quickly during development/demo runs, so we prefer a server-prefetch + client hydration approach. It combines good SEO, fast time-to-first-byte (server-rendered HTML), and interactive client-side features.

- Product detail pages: These pages use `generateStaticParams` and local `getMockProducts()` to pre-generate product pages at build time (SSG). This is a good fit because product data here comes from local mock data and does not change often in this demo. Static generation gives the best performance and caching characteristics for detail pages.

  Why this choice: product detail pages are ideal candidates for SSG when data is stable — it gives maximum performance and small deployment cost.

- API routes & client hooks: There is a small API under `app/api/products/route.ts` that returns paginated mock products. React Query hooks in `hooks/` call these endpoints; server-side code also calls the same API (via `fetchProducts`) so the app behavior stays consistent between server and client.

Notes on ISR/SSR/SSG:

- SSG (Static Site Generation) is used for product detail pages via `generateStaticParams`.
- The home listing behaves like server-side rendering (SSR) because fetch requests use `no-store`, forcing fresh data per request; you can change the cache/revalidate strategy if you want ISR or more aggressive caching.

If you want to switch to ISR (Incremental Static Regeneration) for the listing, update the fetch options or add a `revalidate` value where you fetch server-side (for example, use `fetch('/api/..', { next: { revalidate: 60 }})` or remove `no-store` and add appropriate `revalidate` configs). That will let pages be statically served and regenerated in the background.



## Quick start

- Install dependencies:

  npm install

- Run in development mode:

  npm run dev

- Build for production:

  npm run build

After building you can run the production server with:

  npm start

