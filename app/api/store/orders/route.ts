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

const STOCK_LIMITS: Record<string, number> = {
  notebook: 700,
  'phone-stickers': 500,
  'sticker-pack-1': 3000,
  pens: 1500,
  cap: 350,
  mug: 800,
  'i5-stickers': 3000,
  totebag: 2000,
  brooch: 4000,
  'keychain-middle': 1000,
};
const CANCELLED_STATUSES = new Set(['cancelled', 'canceled']);

const STORE_CATALOG: Record<string, CatalogItem> = {
  notebook: {
    id: 'notebook',
    name: 'Notebook',
    points: 750,
    image: '/store_items/bookv2.png',
  },
  'phone-stickers': {
    id: 'phone-stickers',
    name: 'Phone Stickers',
    points: 375,
    image: '/store_items/phone_stikers.png',
  },
  'sticker-pack-1': {
    id: 'sticker-pack-1',
    name: 'Sticker Pack 1',
    points: 225,
    image: '/store_items/stickerpack1.JPG',
  },
  pens: { id: 'pens', name: 'Pens', points: 450, image: '/store_items/pen.png' },
  cap: { id: 'cap', name: 'Cap', points: 900, image: '/store_items/cap.png' },
  mug: { id: 'mug', name: 'Mug', points: 600, image: '/store_items/mugv2.png' },
  'i5-stickers': {
    id: 'i5-stickers',
    name: 'Sticker Pack 2',
    points: 225,
    image: '/store_items/stickerpack2.JPG',
  },
  totebag: {
    id: 'totebag',
    name: 'Tote Bag',
    points: 225,
    image: '/store_items/totbag.png',
  },
  brooch: {
    id: 'brooch',
    name: 'Brooch',
    points: 450,
    image: '/store_items/brosh.png',
  },
  'keychain-middle': {
    id: 'keychain-middle',
    name: 'Keychain Middle',
    points: 225,
    image: '/store_items/keychain.png',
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

const getSoldCounts = async () => {
  const trackedIds = Object.keys(STOCK_LIMITS);
  if (trackedIds.length === 0) return {};

  const { data, error } = await supabaseServer
    .from('store_orders')
    .select('items,status');

  if (error) {
    throw error;
  }

  const sold: Record<string, number> = {};

  for (const row of data ?? []) {
    const status = typeof row?.status === 'string' ? row.status.toLowerCase() : '';
    if (status && CANCELLED_STATUSES.has(status)) continue;
    const items = Array.isArray(row?.items) ? row.items : [];

    for (const item of items) {
      const id = typeof item?.id === 'string' ? item.id : null;
      if (!id || !(id in STOCK_LIMITS)) continue;
      const quantity = Number(item?.quantity ?? 0);
      if (!Number.isFinite(quantity) || quantity <= 0) continue;
      sold[id] = (sold[id] ?? 0) + quantity;
    }
  }

  return sold;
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

    const soldCounts = await getSoldCounts();
    for (const item of items) {
      if (item.id in STOCK_LIMITS) {
        const remaining = STOCK_LIMITS[item.id] - (soldCounts[item.id] ?? 0);
        if (remaining <= 0) {
          return NextResponse.json(
            { error: `${item.name} is out of stock.` },
            { status: 409 }
          );
        }
        if (item.quantity > remaining) {
          return NextResponse.json(
            { error: `Only ${remaining} left for ${item.name}.` },
            { status: 409 }
          );
        }
      }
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
