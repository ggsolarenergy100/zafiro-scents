import { NextRequest, NextResponse } from 'next/server'
import { getOrderById } from '@backend/services/order.service'
import { getAuthorizedAdmin } from '@/lib/admin-auth'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const adminUser = await getAuthorizedAdmin()
  if (!adminUser) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 })
  }

  const { id } = await params
  const order = await getOrderById(id)

  if (!order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 })
  }

  return NextResponse.json({ order })
}
