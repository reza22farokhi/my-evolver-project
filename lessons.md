# Lessons Learned

## Next.js 16 + Tailwind v4 booking site (2026-12-02)

### What worked
- Manual scaffolding (hand-written `package.json` + configs) was faster and more
  controllable than `create-next-app`, and avoided interactive prompts in the
  sandbox.
- Next.js 16.4.6 (Turbopack) + React 19 + Tailwind v4 (`@import "tailwindcss"` +
  `@theme`, `@tailwindcss/postcss`, no `autoprefixer`) built cleanly on Node 24.
- Server Action + `useActionState` with Zod `safeParse` returning structured
  state (never throwing on validation) kept the form mounted and echoed
  submitted values back on error.

### Gotchas hit
- `eslint.config.mjs` must be a real ES module. Writing a bare JSON object
  (`{ "extends": [...] }`) throws `SyntaxError: Unexpected token ':'` because
  `{` parses as a block and `"extends":` as an invalid label. For
  `eslint-config-next` v16 use the flat-config exports:
  `import nextVitals from "eslint-config-next/core-web-vitals"` and
  `...nextVitals` / `...nextTs` spread into an array.
- `next dev` rewrites `AGENTS.md` and `tsconfig.json` (adds `.next/dev/types`,
  sets `jsx: react-jsx`). Expect these changes; committing them keeps the tree
  clean. Disable with `agentRules: false` if unwanted.
- `next dev` injects a "This is NOT the Next.js you know" block pointing at
  `node_modules/next/dist/docs/` — check bundled docs before assuming APIs.

### Verify checklist for this stack
- `npm run build` (TypeScript + static generation of `/` and `/book`).
- `npm run lint` (flat config).
- `curl` each route for `200` and expected content; read dev output for the port.