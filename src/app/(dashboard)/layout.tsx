import { SidebarNav } from '@/components/layout/sidebar-nav'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen">
      <aside className="w-56 shrink-0 border-r p-4">
        <SidebarNav />
      </aside>
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}
