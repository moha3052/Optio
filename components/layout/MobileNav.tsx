'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Briefcase, FileText, User, CreditCard } from 'lucide-react'

const items = [
  { href: '/dashboard',    icon: LayoutDashboard, label: 'Home' },
  { href: '/jobs',         icon: Briefcase,       label: 'Jobs' },
  { href: '/applications', icon: FileText,        label: 'Apply' },
  { href: '/profile',      icon: User,            label: 'Profile' },
  { href: '/billing',      icon: CreditCard,      label: 'Billing' },
]

export default function MobileNav() {
  const pathname = usePathname()

  return (
    <nav className="flex border-t border-gray-200 bg-white lg:hidden">
      {items.map(({ href, icon: Icon, label }) => {
        const active = pathname === href || pathname.startsWith(href + '/')
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-1 flex-col items-center gap-1 py-3 text-[10px] transition-colors ${
              active ? 'text-green-600' : 'text-gray-400'
            }`}
          >
            <Icon className="h-5 w-5" />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
