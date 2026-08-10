'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'

const NAV_ITEMS = [
  { href: '/', label: 'Invoice List' },
  { href: '/admin', label: 'Admin' },
] as const

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-1">
      {NAV_ITEMS.map(item => {
        const isActive = pathname === item.href

        return (
          <Button
            key={item.href}
            asChild
            variant={isActive ? 'secondary' : 'ghost'}
            className="justify-start"
          >
            <Link href={item.href}>{item.label}</Link>
          </Button>
        )
      })}
    </nav>
  )
}
