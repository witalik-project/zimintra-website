# zimintra.lt

Astro, static output. `npm run dev` for local work.

- `npm run build` local build and checks, `npm run build:github` test build (noindex, mock form), `npm run build:hostinger` production build (fails while required company facts in `src/content/company.ts` are unconfirmed).
- GitHub test build: set `SITE_URL` and `BASE_PATH` (the workflow does this).
- Real client names and the testimonial live in `local-private/` (git-ignored) and are only used by local builds.
