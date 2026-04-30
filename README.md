# Candidate Application UI

Built for the **25th & Staffing** frontend assessment.

**Stack**: Next.js 14 (App Router) · TypeScript · Tailwind CSS

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project structure

```
app/
  page.tsx                         # Route entry point
  layout.tsx                       # Root layout + metadata
  globals.css                      # Tailwind + global styles
  api/
    candidates/route.ts            # GET (list) + POST (create)
    candidates/[id]/route.ts       # PATCH (status) + DELETE

components/
  candidates/
    CandidateApplicationPage.tsx   # Tab controller (client root)
    ApplicationForm.tsx            # Form with validation + API call
    ApplicationList.tsx            # List with loading/error/empty
    ApplicationCard.tsx            # Single candidate row
  ui/
    FormField.tsx                  # Label + input + error message
    FileUploadZone.tsx             # Resume drag/click uploader
    StatusBanner.tsx               # Success / error feedback
    EmptyState.tsx                 # Empty list placeholder
    LoadingSkeletons.tsx           # Skeleton loaders

types/
  candidate.ts                     # Shared TypeScript types

lib/
  api.ts                           # Fetch helpers (GET/POST/PATCH/DELETE)
```

---

## Features

- **Form handling** — controlled inputs, field-level validation, progress bar
- **Loading state** — spinner on submit, skeleton loaders on list fetch
- **Error state** — API error banner with message, retry button on list
- **Empty state** — illustrated placeholder with CTA when no applications exist
- **Success state** — confirmation banner + auto-switch to list view
- **Status management** — update candidate status inline per card
- **Delete** — remove applications with optimistic UI

---

## Deployment

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push to GitHub
2. Import repo in Vercel
3. Deploy — no environment variables needed for the demo

> **Production note**: The API uses in-memory storage (resets on redeploy). Swap the store in `app/api/candidates/route.ts` with a real database (Prisma + PostgreSQL, Supabase, etc.) for persistence.
