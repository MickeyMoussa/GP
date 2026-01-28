import { NextResponse } from 'next/server';

import { supabaseServer } from '@/lib/supabaseServer';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const orderNumber = searchParams.get('orderNumber');

  let query = supabaseServer
    .from('store_orders')
    .select(
      'order_id,order_number,visitor_id,email,status,total_points,items,created_at,delivered_at,points_before,points_after'
    )
    .order('created_at', { ascending: false })
    .limit(50);

  if (orderNumber) {
    query = query.eq('order_number', orderNumber).limit(1);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ orders: data ?? [] });
}

export async function PATCH(request: Request) {
  try {
    const payload = await request.json();
    const orderNumber = typeof payload?.orderNumber === 'string' ? payload.orderNumber : null;
    const status = typeof payload?.status === 'string' ? payload.status : 'delivered';

    if (!orderNumber) {
      return NextResponse.json({ error: 'Missing order number.' }, { status: 400 });
    }

    const updatePayload: Record<string, unknown> = {
      status,
    };

    if (status === 'delivered') {
      updatePayload.delivered_at = new Date().toISOString();
    }

    const { data, error } = await supabaseServer
      .from('store_orders')
      .update(updatePayload)
      .eq('order_number', orderNumber)
      .select(
        'order_id,order_number,visitor_id,email,status,total_points,items,created_at,delivered_at,points_before,points_after'
      )
      .limit(1);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ order: data?.[0] ?? null });
  } catch (error) {
    console.error('Failed to update order', error);
    return NextResponse.json({ error: 'Failed to update order.' }, { status: 500 });
  }
}
