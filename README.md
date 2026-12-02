# Appointment Booking

A simple appointment booking website built with **Next.js (App Router)** and
**Tailwind CSS v4**. It has two pages:

- `/` — homepage / landing page
- `/book` — booking form

## Stack

- Next.js 16 (App Router, Server Components by default)
- React 19 with `useActionState`
- Tailwind CSS v4 (CSS-first config via `@theme` in `app/globals.css`)
- Zod for server-side validation inside a Server Action
- TypeScript

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Project structure

```text
app/
  layout.tsx          # root layout, landmarks, skip link, RTL
  page.tsx            # homepage
  book/
    page.tsx          # booking form page
    actions.ts        # "use server" Server Action
  globals.css         # Tailwind v4 entry + @theme
components/
  booking-form.tsx    # "use client" form using useActionState
lib/
  validation/booking.ts
types/
  form-state.ts
```

## Notes

- The Server Action validates with `safeParse` and returns structured state
  instead of throwing, so validation errors never crash the form.
- Submitted values are echoed back on error so users do not lose their input.
- Dates use a local `YYYY-MM-DD` helper to avoid the UTC off-by-one bug.
- Booking persistence is intentionally stubbed. In production, prevent double
  booking in the database (exclusion constraint or row lock), not in app code.