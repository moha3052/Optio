'use client'

import { useRef, useState } from 'react'
import { Search, Loader2, ChevronDown, ChevronUp } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import api from '@/lib/api'

export default function JobSearchBar() {
  const {
    searchTitle, searchLocation, searchWorkType, searchExperience,
    searchIsLoading, setSearchField, setSearchIsLoading,
  } = useAppStore()

  const [isAdvanced, setIsAdvanced] = useState(false)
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
      await api.post('/agents/start', {
        title: searchTitle.trim(),
        location: searchLocation.trim() || undefined,
        workType: searchWorkType === 'any' ? undefined : searchWorkType,
        experience: searchExperience === 'any' ? undefined : searchExperience,
      })
    } finally {
      setSearchIsLoading(false)
    }
  }

  const inputBase =
    'w-full rounded-lg border bg-gray-50 px-3 py-2 text-sm text-[#0a0a0a] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-colors'

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      {/* Main row */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Find jobs som... fx. Senior Frontend Engineer"
            value={searchTitle}
            onChange={(e) => {
              setSearchField({ searchTitle: e.target.value })
              if (titleError) setTitleError(false)
            }}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            disabled={searchIsLoading}
            className={`${inputBase} pl-10 pr-4 ${
              titleError
                ? 'border-red-400 focus:ring-red-100'
                : 'border-gray-200 focus:ring-green-500/20 focus:border-green-400'
            }`}
          />
        </div>
        <button
          onClick={handleSubmit}
          disabled={searchIsLoading}
          className="flex items-center gap-2 whitespace-nowrap rounded-lg bg-green-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700 disabled:opacity-60"
        >
          {searchIsLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Agenten søger...
            </>
          ) : (
            'Start søgning'
          )}
        </button>
      </div>

      {titleError && (
        <p className="mt-1.5 text-xs text-red-500">
          Skriv en jobtitel for at starte søgningen
        </p>
      )}

      {/* Toggle */}
      <button
        onClick={() => setIsAdvanced((v) => !v)}
        className="mt-2 flex items-center gap-1 text-xs text-gray-400 transition-colors hover:text-gray-600"
      >
        {isAdvanced ? (
          <>
            <ChevronUp className="h-3.5 w-3.5" />
            Simpel søgning
          </>
        ) : (
          <>
            <ChevronDown className="h-3.5 w-3.5" />
            Avanceret søgning
          </>
        )}
      </button>

      {/* Advanced fields */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isAdvanced ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="grid grid-cols-1 gap-3 pt-3 sm:grid-cols-3">
          <input
            type="text"
            placeholder="fx. København, Remote"
            value={searchLocation}
            onChange={(e) => setSearchField({ searchLocation: e.target.value })}
            disabled={searchIsLoading}
            className={`${inputBase} border-gray-200 focus:ring-green-500/20 focus:border-green-400`}
          />
          <select
            value={searchWorkType}
            onChange={(e) =>
              setSearchField({ searchWorkType: e.target.value as 'any' | 'remote' | 'hybrid' | 'onsite' })
            }
            disabled={searchIsLoading}
            className={`${inputBase} border-gray-200 focus:ring-green-500/20 focus:border-green-400`}
          >
            <option value="any">Remote / Hybrid / Onsite</option>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">Onsite</option>
          </select>
          <select
            value={searchExperience}
            onChange={(e) =>
              setSearchField({ searchExperience: e.target.value as 'any' | 'junior' | 'mid' | 'senior' | 'lead' })
            }
            disabled={searchIsLoading}
            className={`${inputBase} border-gray-200 focus:ring-green-500/20 focus:border-green-400`}
          >
            <option value="any">Erfaringsniveau</option>
            <option value="junior">Junior</option>
            <option value="mid">Mid</option>
            <option value="senior">Senior</option>
            <option value="lead">Lead</option>
          </select>
        </div>
      </div>
    </div>
  )
}
