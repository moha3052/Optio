'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Briefcase, FileText,
  CreditCard, Settings, LogOut,
  ChevronLeft, ChevronRight,
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/store/useAppStore'

const navItems = [
  { href: '/dashboard',    icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/jobs',         icon: Briefcase,       label: 'Jobs'},
  { href: '/applications', icon: FileText,        label: 'Applications' },
]

const bottomItems = [
  { href: '/billing',  icon: CreditCard, label: 'Billing' },
  { href: '/settings', icon: Settings,   label: 'Settings' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { session, signOut } = useAuth()
  const { sidebarOpen, toggleSidebar } = useAppStore()
  const email = session?.user?.email ?? ''
  const initial = email ? email[0].toUpperCase() : '?'

  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  async function handleSignOut() {
    setMenuOpen(false)
    await signOut()
    router.push('/login')
  }

  const expanded = sidebarOpen

  return (
    <aside className={`hidden shrink-0 flex-col border-r border-gray-200 bg-gray-50 transition-all duration-200 lg:flex ${expanded ? 'w-56' : 'w-14'}`}>

      {/* Logo + collapse toggle */}
      <div className={`flex h-14 items-center border-b border-gray-100 px-3  ${expanded ? 'justify-between' : 'justify-center'}`}>
        {expanded && (
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <Image src="/quaero-icon-green.svg" alt="Optio" width={25} height={25} className="rounded-md " />
            <span className="text-xl font-semibold tracking-tight text-[#0a0a0a]">Optio</span>
          </Link>
        )}
        <button
          onClick={toggleSidebar}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-700"
        >
          {expanded ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </button>
      </div>

      {/* Main nav */}
      <nav className="flex-1 space-y-0.5 px-2 pt-3">
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              title={!expanded ? label : undefined}
              className={`flex items-center rounded-lg px-2 py-2 text-sm transition-all ${
                expanded ? 'justify-between' : 'justify-center'
              } ${
                active
                  ? 'bg-white font-medium text-[#0a0a0a] shadow-sm'
                  : 'text-gray-400 hover:bg-white/70 hover:text-gray-700'
              }`}
            >
              <div className={`flex items-center ${expanded ? 'gap-2.5' : ''}`}>
                <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-green-500' : 'text-gray-400'}`} />
                {expanded && label}
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-gray-100 px-2 py-3 space-y-0.5">
        {bottomItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              title={!expanded ? label : undefined}
              className={`flex items-center rounded-lg px-2 py-2 text-sm transition-all ${
                expanded ? 'gap-2.5' : 'justify-center'
              } ${
                active
                  ? 'bg-white font-medium text-[#0a0a0a] shadow-sm'
                  : 'text-gray-400 hover:bg-white/70 hover:text-gray-700'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-green-500' : 'text-gray-400'}`} />
              {expanded && label}
            </Link>
          )
        })}

        {/* User menu */}
        <div ref={menuRef} className="mt-1">
          {menuOpen && expanded && (
            <div className="mb-2 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-lg shadow-black/[0.06]">
              <div className="border-b border-gray-100" />
              <button
                onClick={handleSignOut}
                className="flex w-full items-center gap-2.5 px-3 py-2.5 text-sm text-red-500 transition-colors hover:bg-red-50"
              >
                <LogOut className="h-4 w-4" />
                Log out
              </button>
            </div>
          )}

          <button
            onClick={() => expanded ? setMenuOpen((v) => !v) : handleSignOut()}
            title={!expanded ? 'Log out' : undefined}
            className={`flex w-full items-center rounded-lg px-2 py-2 text-sm text-gray-400 transition-colors hover:bg-white/70 hover:text-gray-700 ${expanded ? 'gap-2.5' : 'justify-center'}`}
          >
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-emerald-600 text-[10px] font-bold text-white">
              {initial}
            </div>
            {expanded && (
              <span className="min-w-0 flex-1 truncate text-left text-xs text-gray-500">{email}</span>
            )}
          </button>
        </div>
      </div>

    </aside>
  )
}
