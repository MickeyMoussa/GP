import { NextResponse } from 'next/server';

import { supabaseServer } from '@/lib/supabaseServer';

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const orderId = typeof payload?.orderId === 'string' ? payload.orderId : null;
    const visitorId = Number(payload?.visitorId);

    if (!orderId || !Number.isFinite(visitorId) || visitorId <= 0) {
      return NextResponse.json({ error: 'Missing order id.' }, { status: 400 });
    }

    const { data: order, error: orderError } = await supabaseServer
      .from('store_orders')
      .select('order_id,visitor_id,status,total_points')
      .eq('order_id', orderId)
      .limit(1)
      .maybeSingle();

    if (orderError) {
      return NextResponse.json({ error: orderError.message }, { status: 500 });
    }

    if (!order || order.visitor_id !== visitorId) {
      return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
    }

    if (String(order.status).toLowerCase() === 'delivered') {
      return NextResponse.json({ error: 'Order already delivered.' }, { status: 400 });
    }

    const refundPoints = Number(order.total_points ?? 0);

    const { data: pointsRow, error: pointsError } = await supabaseServer
      .from('pointtable')
      .select('current_points')
      .eq('visitor_id', visitorId)
      .limit(1)
      .maybeSingle();

    if (pointsError) {
      return NextResponse.json({ error: pointsError.message }, { status: 500 });
    }

    const currentPoints = Number(pointsRow?.current_points ?? 0);
    const nextPoints = currentPoints + refundPoints;

    const { error: updateError } = await supabaseServer
      .from('pointtable')
      .update({ current_points: nextPoints })
      .eq('visitor_id', visitorId);

    if (updateError) {
      return NextResponse.json({ error: updateError.message }, { status: 500 });
    }

    const { error: deleteError } = await supabaseServer
      .from('store_orders')
      .delete()
      .eq('order_id', orderId)
      .eq('visitor_id', visitorId);

    if (deleteError) {
      return NextResponse.json({ error: deleteError.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, pointsAfter: nextPoints });
  } catch (error) {
    console.error('Cancel order failed', error);
    return NextResponse.json({ error: 'Failed to cancel order.' }, { status: 500 });
  }
}
