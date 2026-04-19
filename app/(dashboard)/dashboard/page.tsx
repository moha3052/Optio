'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { Search, Loader2, ArrowUp } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { useAuth } from '@/hooks/useAuth'
import api from '@/lib/api'

function greeting(name: string) {
  const h = new Date().getHours()
  const time = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
  return name ? `${time}, ${name}.` : `${time}.`
}

/* ── mock data ─────────────────────────────────────── */
const chips = [
  'Find Senior Frontend jobs i København',
  'Søg remote Python developer stillinger',
  'Find junior marketing jobs',
]

/* ── page ──────────────────────────────────────────── */
export default function DashboardPage() {
  const { session } = useAuth()
  const rawName: string =
    (session?.user?.user_metadata?.full_name as string | undefined) ??
    session?.user?.email?.split('@')[0] ??
    ''
  const firstName = rawName.split(' ')[0]

  const {
    searchTitle, searchIsLoading,
    setSearchField, setSearchIsLoading,
  } = useAppStore()

  const [titleError, setTitleError] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleSubmit() {
    if (!searchTitle.trim()) {
      setTitleError(true)
      inputRef.current?.focus()
      return
    }
    setTitleError(false)
    setSearchIsLoading(true)
    try {
      await api.post('/agents/start', { title: searchTitle.trim() })
    } finally {
      setSearchIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-full flex-col bg-white">

      {/* ── Hero: centered input ── */}
      <section className="flex flex-1 flex-col items-center justify-center px-6 pb-24 pt-10">
        <div className="w-full max-w-2xl space-y-4">

          {/* Greeting */}
          <div className="mb-6 text-center">
            <h1 className="text-4xl font-semibold tracking-tight text-[#0a0a0a]">{greeting(firstName)}</h1>
            <p className="mt-2 text-base text-gray-400">Type what you want to do — your agent handles the rest.</p>
          </div>

          {/* Large input */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-300" />
            <input
              ref={inputRef}
              autoFocus
              type="text"
              placeholder="Hvad vil du arbejde med?"
              value={searchTitle}
              onChange={(e) => {
                setSearchField({ searchTitle: e.target.value })
                if (titleError) setTitleError(false)
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              disabled={searchIsLoading}
              className={`w-full rounded-2xl border bg-white py-4 pl-12 pr-36 text-base text-[#0a0a0a] placeholder:text-gray-300 shadow-sm focus:outline-none focus:ring-2 transition-all ${
                titleError
                  ? 'border-red-300 focus:ring-red-100'
                  : 'border-gray-200 focus:border-green-400 focus:ring-green-500/20'
              }`}
            />
            <button
              onClick={handleSubmit}
              disabled={searchIsLoading}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg bg-green-600 text-white transition-colors hover:bg-green-700 disabled:opacity-60"
            >
              {searchIsLoading
                ? <Loader2 className="h-4 w-4 animate-spin" />
                : <ArrowUp className="h-4 w-4" />
              }
            </button>
          </div>

          {titleError && (
            <p className="text-xs text-red-500">Skriv en jobtitel for at starte søgningen</p>
          )}

          {/* Suggestion chips */}
          <div className="flex flex-wrap gap-2">
            {chips.map((chip) => (
              <button
                key={chip}
                onClick={() => setSearchField({ searchTitle: chip })}
                className="rounded-full border border-gray-200 px-3.5 py-1.5 text-sm text-gray-500 transition-colors hover:border-gray-400 hover:text-gray-700"
              >
                {chip}
              </button>
            ))}
            <Link
              href="/applications"
              className="rounded-full border border-gray-200 px-3.5 py-1.5 text-sm text-gray-500 transition-colors hover:border-gray-400 hover:text-gray-700"
            >
              Se mine ventende ansøgninger →
            </Link>
          </div>

        </div>
      </section>


    </div>
  )
}
