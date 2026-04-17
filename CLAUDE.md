# CLAUDE.md — Frontend (Optio UI)

## Projektbeskrivelse
Next.js frontend til JobAgent — en agentic AI SaaS platform der automatisk finder jobstillinger, genererer skræddersyede CV'er og ansøgninger, og søger jobs på brugerens vegne. Kommunikerer med separat FastAPI backend.

---

## Tech Stack

| Teknologi | Formål |
|---|---|
| **Next.js 14+** | React framework (App Router) |
| **Tailwind CSS** | Styling |
| **TypeScript** | Sprog |
| **Zustand** | Global state management |
| **TanStack Query** | Server state, caching og data fetching |
| **Axios** | HTTP klient til backend API |
| **Supabase JS** | Auth (token håndtering client-side) |
| **Stripe.js** | Betalingsflow (checkout) |
| **Shadcn/ui** | UI komponent bibliotek (bygget på Tailwind) |

---

## Projektstruktur

```
frontend/
├── app/                          # Next.js App Router
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── register/
│   │       └── page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx            # Dashboard layout med sidebar
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Overblik / home
│   │   ├── jobs/
│   │   │   ├── page.tsx          # Liste over fundne jobs
│   │   │   └── [id]/
│   │   │       └── page.tsx      # Enkelt job detalje
│   │   ├── applications/
│   │   │   ├── page.tsx          # Liste over ansøgninger
│   │   │   └── [id]/
│   │   │       └── page.tsx      # Rediger/godkend ansøgning
│   │   ├── profile/
│   │   │   └── page.tsx          # Brugerprofil og præferencer
│   │   └── billing/
│   │       └── page.tsx          # Abonnement og betaling
│   ├── api/                      # Next.js API routes (kun til Stripe webhooks)
│   │   └── stripe/
│   │       └── webhook/
│   │           └── route.ts
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page (marketing)
├── components/
│   ├── ui/                       # Shadcn/ui komponenter (auto-genereret)
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── MobileNav.tsx
│   ├── jobs/
│   │   ├── JobCard.tsx           # Job kort med approve/reject knapper
│   │   ├── JobList.tsx
│   │   └── JobSearchForm.tsx     # Formular til at starte ny søgning
│   ├── applications/
│   │   ├── ApplicationCard.tsx
│   │   ├── CVEditor.tsx          # Redigér genereret CV
│   │   └── CoverLetterEditor.tsx
│   ├── agent/
│   │   └── AgentStatusBanner.tsx # Viser om agent kører aktivt
│   └── billing/
│       └── PricingCard.tsx
├── lib/
│   ├── api.ts                    # Axios instans med base URL og interceptors
│   ├── supabase.ts               # Supabase browser klient
│   └── utils.ts                  # Hjælpefunktioner (cn, formatters etc.)
├── hooks/
│   ├── useAuth.ts                # Auth state og login/logout
│   ├── useJobs.ts                # TanStack Query hooks til jobs
│   ├── useApplications.ts        # TanStack Query hooks til ansøgninger
│   └── useAgentStatus.ts         # Polling af agent status
├── store/
│   └── useAppStore.ts            # Zustand global state
├── types/
│   ├── job.ts
│   ├── application.ts
│   └── user.ts
├── middleware.ts                  # Next.js middleware (auth guard)
├── .env.example
├── tailwind.config.ts
├── tsconfig.json
└── CLAUDE.md
```

---

## Miljøvariabler (.env.local)

```env
# Backend API
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1

# Supabase (kun til client-side auth token håndtering)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
```

---

## Sider og flows

### Landing Page (`/`)
- Marketing side med priser, features og CTA
- Ikke-autentificerede brugere

### Onboarding flow (efter register)
1. Udfyld profil (navn, ønsket jobtype, skills, lokation)
2. Upload eller indsæt basis-CV
3. Vælg præferencer (remote/hybrid/onsite)

### Dashboard (`/dashboard`)
- Overblik: aktive søgninger, sendte ansøgninger, svar
- Agent status banner (kører / idle)
- Quick actions

### Jobs (`/jobs`)
- Liste over jobs agenten har fundet
- Hvert job har: **Godkend** / **Afvis** knapper
- Filtrering og sortering
- Bruger SKAL godkende før ansøgning genereres

### Ansøgninger (`/applications`)
- Liste over genererede ansøgninger
- Status: `draft` → `approved` → `sent`
- Klik ind på ansøgning → se og redigér CV + cover letter
- **Godkend og send** knap — sender til virksomheden

### Profil (`/profile`)
- Opdatér jobpræferencer
- Redigér basis-CV
- Sprogindstillinger

### Billing (`/billing`)
- Vis nuværende plan
- Upgrade/downgrade
- Stripe Customer Portal link

---

## Auth flow

Auth håndteres af **Supabase** client-side og **FastAPI** backend:

1. Bruger logger ind via Supabase JS (`supabase.auth.signIn`)
2. Supabase returnerer JWT access token
3. Alle API kald til FastAPI inkluderer token i `Authorization: Bearer <token>` header
4. Next.js middleware beskytter `/dashboard/*` routes — redirecter til `/login` hvis ikke autentificeret

```typescript
// lib/api.ts — Axios interceptor tilføjer token automatisk
api.interceptors.request.use(async (config) => {
  const { data: { session } } = await supabase.auth.getSession()
  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`
  }
  return config
})
```

---

## Kodestandarder

- **Sprog:** Al kode og kommentarer skrives på **engelsk**
- **TypeScript:** Strict mode aktiveret — ingen `any` typer
- **Komponenter:** Funktionelle komponenter med hooks — ingen class components
- **Filnavne:** PascalCase til komponenter (`JobCard.tsx`), camelCase til alt andet
- **Imports:** Brug absolut import alias `@/` (konfigureret i tsconfig)
- **Server vs Client:** Brug `"use client"` kun når nødvendigt (interaktivitet/hooks)
- **TanStack Query:** Alt data fetching fra backend går igennem TanStack Query hooks
- **Formularer:** Brug `react-hook-form` + `zod` til validering

---

## Design principper

- **Mobil-first** — Tailwind breakpoints starter fra `sm:`
- **Dark mode** — Understøt via Tailwind `dark:` klasser
- **Loading states** — Alle asynkrone handlinger viser skeleton eller spinner
- **Optimistic updates** — Brug TanStack Query's optimistic update pattern til approve/reject
- **Feedback** — Toast notifikationer (via Shadcn/ui `Sonner`) ved alle handlinger
- **Human-in-the-loop UI** — Gør det meget tydeligt for bruger hvad agenten vil gøre og kræv aktiv bekræftelse

---

## Vigtige principper

1. **Intet sendes uden bekræftelse** — UI skal altid have en tydelig "Godkend og send" handling
2. **Real-time agent status** — Poll `/api/v1/agents/status` hvert 5. sekund når agent kører
3. **Fejlhåndtering** — Vis altid meningsfulde fejlbeskeder til brugeren (ikke "Something went wrong")
4. **Tilgængelighed** — Følg WCAG 2.1 AA: korrekte aria-labels, keyboard navigation, farvekontrast

---

## Kom i gang

```bash
# Installér afhængigheder
npm install

# Kopiér miljøvariabler
cp .env.example .env.local

# Kør development server
npm run dev
# → http://localhost:3000

# Installér Shadcn/ui komponenter
npx shadcn-ui@latest init
```

---

## Backend kommunikation

Frontenden kommunikerer **udelukkende** med FastAPI backend via REST. Aldrig direkte til Supabase database (undtagen auth tokens).

```
Frontend (Next.js :3000)
        ↕ REST API (Axios)
Backend (FastAPI :8000)
        ↕
   Supabase DB / Redis / LangGraph
```

---

## Nyttige ressourcer

- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Shadcn/ui Docs](https://ui.shadcn.com)
- [TanStack Query Docs](https://tanstack.com/query/latest)
- [Zustand Docs](https://zustand-demo.pmnd.rs)
- [Supabase JS Client](https://supabase.com/docs/reference/javascript)
