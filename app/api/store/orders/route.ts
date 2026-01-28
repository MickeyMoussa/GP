import { NextResponse } from 'next/server';

import { supabaseServer } from '@/lib/supabaseServer';

type CatalogItem = {
  id: string;
  name: string;
  points: number;
  image?: string;
};

type RawItem = {
  id?: string;
  quantity?: number;
};

const STORE_CATALOG: Record<string, CatalogItem> = {
  notebook: {
    id: 'notebook',
    name: 'Notebook',
    points: 700,
    image: '/store_items/book.png',
  },
  'phone-stickers': {
    id: 'phone-stickers',
    name: 'Phone Stickers',
    points: 1000,
    image: '/store_items/stikers.png',
  },
  pens: { id: 'pens', name: 'Pens', points: 1500, image: '/store_items/pen.png' },
  cap: { id: 'cap', name: 'Cap', points: 350, image: '/store_items/cap.png' },
  mug: { id: 'mug', name: 'Mug', points: 800, image: '/store_items/mag.png' },
  'i5-stickers': {
    id: 'i5-stickers',
    name: 'Phone Stickers',
    points: 6000,
    image: '/store_items/brosh.png',
  },
  totebag: {
    id: 'totebag',
    name: 'Tote Bag',
    points: 2000,
    image: '/store_items/totbag.png',
  },
  brooch: {
    id: 'brooch',
    name: 'Brooch',
    points: 4000,
    image: '/store_items/brosh.png',
  },
};

const normalizeItems = (items: RawItem[]) => {
  const normalized: Array<{
    id: string;
    name: string;
    points: number;
    quantity: number;
    image?: string;
  }> = [];

  for (const entry of items) {
    if (!entry?.id) continue;
    const catalog = STORE_CATALOG[entry.id];
    if (!catalog) continue;
    const quantity = Number(entry.quantity ?? 0);
    if (!Number.isFinite(quantity) || quantity <= 0) continue;
    normalized.push({
      id: catalog.id,
      name: catalog.name,
      points: catalog.points,
      quantity,
      image: catalog.image,
    });
  }

  return normalized;
};

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const visitorId = Number(payload?.visitorId);
    const email = typeof payload?.email === 'string' ? payload.email : null;
    const rawItems = Array.isArray(payload?.items) ? payload.items : [];

    if (!Number.isFinite(visitorId) || visitorId <= 0) {
      return NextResponse.json({ error: 'Missing visitor id.' }, { status: 400 });
    }

    const items = normalizeItems(rawItems);
    if (items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty.' }, { status: 400 });
    }

    const totalPoints = items.reduce(
      (sum, item) => sum + item.points * item.quantity,
      0
    );

    const { data, error } = await supabaseServer.rpc('create_store_order', {
      p_visitor_id: visitorId,
      p_email: email,
      p_items: items,
      p_total_points: totalPoints,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    const row = Array.isArray(data) ? data[0] : data;

    return NextResponse.json({
      orderId: row?.order_id ?? null,
      orderNumber: row?.order_number ?? null,
      pointsBefore: row?.points_before ?? null,
      pointsAfter: row?.points_after ?? null,
    });
  } catch (error) {
    console.error('Store order creation failed', error);
    return NextResponse.json({ error: 'Failed to create order.' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const visitorId = Number(searchParams.get('visitorId'));

  if (!Number.isFinite(visitorId) || visitorId <= 0) {
    return NextResponse.json({ error: 'Missing visitor id.' }, { status: 400 });
  }

  const { data, error } = await supabaseServer
    .from('store_orders')
    .select(
      'order_id,order_number,visitor_id,email,status,total_points,items,created_at,delivered_at,points_before,points_after'
    )
    .eq('visitor_id', visitorId)
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ orders: data ?? [] });
}
