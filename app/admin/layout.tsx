import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { AdminHeaderNav } from '@/components/admin/AdminHeaderNav'
import { getAuthorizedAdmin } from '@/lib/admin-auth'

export const metadata: Metadata = {
  title: 'Atelier Admin Console — Zafiro Scents',
  description: 'Zafiro Scents Administrative Dashboard and Order Management',
  robots: {
    index: false,
    follow: false,
  },
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const adminUser = await getAuthorizedAdmin()

  if (!adminUser) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
      {/* Admin Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF2EB]/95 backdrop-blur-md border-b border-[var(--border)] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left Brand */}
            <div className="flex items-center gap-3">
              <Link href="/admin" className="flex items-center gap-2 group">
                <span className="font-display text-lg text-[var(--text)] tracking-wider">
                  Zafiro Scents <span className="text-[var(--accent)] text-xs font-sans tracking-normal">| Atelier</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-[var(--accent)] text-white">
                  Admin
                </span>
              </Link>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <AdminHeaderNav user={adminUser} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Admin Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Admin Footer */}
      <footer className="border-t border-[var(--border)] py-4 text-center text-xs text-[var(--text-muted)] bg-[var(--bg-surface)]">
        Zafiro Scents Administrative Console • Pakistan
      </footer>
    </div>
  )
}
