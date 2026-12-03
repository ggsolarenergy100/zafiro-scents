import { NextResponse } from 'next/server'
import { prisma } from '@backend/database/db'
import { getAuthorizedAdmin } from '@/lib/admin-auth'

export async function GET() {
  try {
    const adminUser = await getAuthorizedAdmin()

    if (!adminUser) {
      return NextResponse.json({ error: 'Not Found' }, { status: 404 })
    }

    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        variants: {
          orderBy: { sizeMl: 'asc' },
        },
      },
    })

    return NextResponse.json({ products })
  } catch (error) {
    console.error('Admin products fetch error:', error)
    return NextResponse.json({ error: 'Failed to retrieve products' }, { status: 500 })
  }
}
