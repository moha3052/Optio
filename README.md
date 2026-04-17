# Optio — AI-Powered Job Application Platform

> Land your next job automatically. Optio finds relevant jobs, writes tailored CVs and cover letters, and submits applications — all on autopilot. You approve before anything is sent.

![Optio Landing Page](public/microsoft-copilot-pEVjp7yIc2A-unsplash.jpg)

---

## What is Optio?

Optio is an agentic AI SaaS platform that automates the job application process end-to-end. It continuously searches 50+ job boards, generates tailored CVs and cover letters for each role, and submits applications — but only after you approve them. You stay in control at every step.

### How it works

1. **Tell Optio what you want** — Set your preferences once: role, location, seniority, salary range
2. **Review & approve jobs** — Each matched job lands in your queue. One click to approve
3. **Applications sent** — Optio generates a tailored CV + cover letter, you review, hit send

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14+** | React framework (App Router) |
| **TypeScript** | Language (strict mode) |
| **Tailwind CSS** | Styling |
| **Shadcn/ui** | UI component library |
| **Zustand** | Global state management |
| **TanStack Query** | Server state & data fetching |
| **Axios** | HTTP client for backend API |
| **Supabase JS** | Auth (client-side token handling) |
| **Stripe.js** | Payment flow (checkout) |
| **Framer Motion** | Animations |

---

## Project Structure

```
app/
├── (auth)/
│   ├── login/page.tsx          # Login page
│   └── register/page.tsx       # Register page
├── (dashboard)/
│   ├── layout.tsx              # Dashboard layout (sidebar + header)
│   ├── dashboard/page.tsx      # Overview / home
│   ├── jobs/page.tsx           # Job queue (approve / reject)
│   ├── applications/page.tsx   # Applications list
│   ├── profile/page.tsx        # User profile & preferences
│   └── billing/page.tsx        # Subscription & payment
├── api/
│   └── stripe/webhook/         # Stripe webhook handler
├── layout.tsx                  # Root layout
└── page.tsx                    # Landing page (marketing)

components/
├── layout/
│   ├── Sidebar.tsx
│   ├── Header.tsx
│   └── MobileNav.tsx
├── jobs/
│   ├── JobCard.tsx
│   └── JobList.tsx
└── applications/
    ├── CVEditor.tsx
    └── CoverLetterEditor.tsx

lib/
├── api.ts                      # Axios instance + interceptors
├── supabase.ts                 # Supabase browser client
└── utils.ts                    # Helper functions

hooks/
├── useAuth.ts                  # Auth state & login/logout
├── useJobs.ts                  # TanStack Query hooks for jobs
└── useApplications.ts          # TanStack Query hooks for applications
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project
- A [Stripe](https://stripe.com) account (optional for development)
- The [Optio backend](https://github.com) running on port 8000

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/optio-frontend.git
cd optio-frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
```

### Environment Variables

Edit `.env.local` with your values:

```env
# Backend API
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1

# Supabase (client-side auth token handling only)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---

## Key Features

### Human-in-the-loop
Nothing is sent without your explicit approval. Every job match and every application requires a deliberate action from you before Optio proceeds.

### Real-time Agent Status
The AI agent runs continuously in the background, polling `/api/v1/agents/status` every 5 seconds when active. A live indicator in the sidebar shows when it is searching.

### Tailored Applications
For each approved job, Optio generates a CV and cover letter specifically tailored to that job description — optimised for ATS systems and keyword matching.

### Full Application Tracking
Track every application through its lifecycle: `draft → approved → sent`, with timestamps and status badges throughout the dashboard.

---

## Auth Flow

1. User signs in via Supabase (`supabase.auth.signInWithPassword` or Google OAuth)
2. Supabase returns a JWT access token
3. All API calls to the FastAPI backend include the token in `Authorization: Bearer <token>`
4. Next.js middleware protects `/dashboard/*` routes — redirects to `/login` if unauthenticated

---

## Architecture

```
Frontend (Next.js :3000)
        ↕ REST API (Axios + JWT)
Backend (FastAPI :8000)
        ↕
   Supabase DB / Redis / LangGraph
```

The frontend communicates **exclusively** with the FastAPI backend via REST. It never queries the Supabase database directly (only uses Supabase for auth tokens).

---

## Pages Overview

| Route | Description |
|---|---|
| `/` | Marketing landing page |
| `/login` | Sign in with email or Google |
| `/register` | Create account |
| `/dashboard` | Overview: stats, job queue, activity feed |
| `/jobs` | Full job list with approve/reject actions |
| `/jobs/[id]` | Single job detail |
| `/applications` | All generated applications |
| `/applications/[id]` | Edit CV + cover letter, approve & send |
| `/profile` | Job preferences, base CV, language settings |
| `/billing` | Subscription plan, upgrade, Stripe portal |

---

## Pricing Plans

| Plan | Price | Applications |
|---|---|---|
| **Free** | €0 / forever | 3 / month |
| **Pro** | €19 / month | 40 / month |
| **Power** | €39 / month | Unlimited |

---

## Code Standards

- All code and comments are written in **English**
- TypeScript **strict mode** — no `any` types
- Functional components with hooks only — no class components
- Filenames: PascalCase for components, camelCase for everything else
- Absolute imports via `@/` alias
- All data fetching goes through **TanStack Query** hooks
- Forms use **react-hook-form** + **zod** for validation

---

## License

Private — all rights reserved.
