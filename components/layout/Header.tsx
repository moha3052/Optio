'use client'

import { Bell, Search } from 'lucide-react'

export default function Header() {
  return (
    <header className="flex h-12 items-center justify-between border-b border-gray-200 bg-white px-6">

      {/* Search */}
      <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-400 w-56 cursor-text hover:border-gray-300 transition-colors">
        <Search className="h-3.5 w-3.5 shrink-0" />
        <span className="text-xs">Search…</span>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        <button className="relative rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-green-500" />
        </button>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-100 text-xs font-semibold text-green-700">
          M
        </div>
      </div>

    </header>
  )
}
