import { auth } from '@/auth'

/**
 * Verifies that the current request belongs to an authenticated user
 * whose email matches process.env.ADMIN_EMAIL (case-insensitive).
 * Returns null if ADMIN_EMAIL is not configured, user is not signed in,
 * or emails do not match.
 */
export async function getAuthorizedAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  if (!adminEmail) {
    return null
  }

  const session = await auth()
  const userEmail = session?.user?.email?.trim().toLowerCase()

  if (!session?.user || !userEmail || userEmail !== adminEmail) {
    return null
  }

  return session.user
}
