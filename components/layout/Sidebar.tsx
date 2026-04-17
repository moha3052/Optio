'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Briefcase, FileText, User, CreditCard,
  Settings, HelpCircle, ChevronRight, Zap,
} from 'lucide-react'

const navItems = [
  { href: '/dashboard',    icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/jobs',         icon: Briefcase,       label: 'Jobs',        badge: '4' },
  { href: '/applications', icon: FileText,        label: 'Applications' },
  { href: '/profile',      icon: User,            label: 'Profile' },
  { href: '/billing',      icon: CreditCard,      label: 'Billing' },
]

const bottomItems = [
  { href: '/settings', icon: Settings,   label: 'Settings' },
  { href: '/help',     icon: HelpCircle, label: 'Help' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden w-56 shrink-0 flex-col border-r border-gray-200 bg-white lg:flex">

      {/* Logo + workspace */}
      <div className="border-b border-gray-100 px-4 py-4">
        <Link href="/" className="flex items-center gap-2 text-sm font-bold tracking-tight text-[#0a0a0a]">
          <Image src="/quaero-icon-green.svg" alt="Optio" width={24} height={24} className="rounded-md" />
          Optio
        </Link>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-[10px] font-semibold text-green-700">
              M
            </div>
            <span className="text-xs font-medium text-gray-700">My workspace</span>
          </div>
          <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
        </div>
      </div>

      {/* Main nav */}
      <nav className="flex-1 space-y-0.5 px-2 py-3">
        {navItems.map(({ href, icon: Icon, label, badge }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                active
                  ? 'bg-gray-100 font-medium text-[#0a0a0a]'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`h-4 w-4 ${active ? 'text-green-600' : 'text-gray-400'}`} />
                {label}
              </div>
              {badge && (
                <span className="rounded-full bg-green-100 px-1.5 py-0.5 text-[10px] font-semibold text-green-700">
                  {badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Agent status card */}
      <div className="mx-3 mb-3 rounded-xl border border-green-100 bg-green-50 p-3">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          <span className="text-xs font-semibold text-green-800">Agent active</span>
        </div>
        <p className="text-[11px] leading-relaxed text-green-700">
          Searching 50+ job boards for new matches
        </p>
        <div className="mt-2 flex items-center gap-1">
          <Zap className="h-3 w-3 text-green-600" />
          <span className="text-[10px] font-medium text-green-600">4 new jobs found today</span>
        </div>
      </div>

      {/* Bottom nav */}
      <div className="space-y-0.5 border-t border-gray-100 px-2 py-3">
        {bottomItems.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-400 transition-colors hover:bg-gray-50 hover:text-gray-700"
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </div>

    </aside>
  )
}
