import { notFound } from 'next/navigation'
import { AdminDashboard } from '@/components/admin/AdminDashboard'
import { getAuthorizedAdmin } from '@/lib/admin-auth'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const adminUser = await getAuthorizedAdmin()
  if (!adminUser) {
    notFound()
  }

  return <AdminDashboard />
}
