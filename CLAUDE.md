@AGENTS.md
@BRIEF.md
@DESIGN.md

## Rules

- `npm run build` and `node --test tests/*.test.mjs` before every pull request
- Merging to `master` updates the live site (Netlify)
- EN at `/`, DE at `/de/`. Slugs: `src/i18n/utils.ts`
- Removed or renamed page: add a redirect in `netlify.toml`
