'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Bell, LogOut, User } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

export default function Header() {
  const { session, signOut } = useAuth()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const email = session?.user?.email ?? ''
  const initial = email ? email[0].toUpperCase() : '?'

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  async function handleSignOut() {
    setOpen(false)
    await signOut()
    router.push('/login')
  }

  return (
    <header className="flex h-14 items-center justify-end border-b border-gray-100 bg-white px-6">

      {/* Right actions */}
      <div className="flex items-center gap-2">

        {/* Bell */}
        <button className="relative rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-green-500 ring-2 ring-white" />
        </button>

        {/* Avatar + dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-emerald-600 text-xs font-bold text-white shadow-sm hover:shadow-md hover:scale-105 transition-all"
          >
            {initial}
          </button>

          {open && (
            <div className="absolute right-0 top-10 z-50 w-56 rounded-2xl border border-gray-100 bg-white shadow-xl shadow-black/[0.08]">
              {/* User info */}
              <div className="border-b border-gray-100 px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-emerald-600 text-sm font-bold text-white">
                    {initial}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-gray-900">{email}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">Free plan</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="p-1.5">
                <button
                  onClick={() => { setOpen(false); router.push('/profile') }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  <User className="h-3.5 w-3.5 text-gray-400" />
                  Profile
                </button>
                <button
                  onClick={handleSignOut}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

    </header>
  )
}
