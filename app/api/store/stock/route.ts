import { NextResponse } from 'next/server';

import { supabaseServer } from '@/lib/supabaseServer';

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

export async function GET() {
  try {
    const soldCounts = await getSoldCounts();
    const stock = Object.entries(STOCK_LIMITS).map(([id, total]) => ({
      id,
      total,
      remaining: Math.max(0, total - (soldCounts[id] ?? 0)),
    }));

    return NextResponse.json({ stock });
  } catch (error) {
    console.error('Failed to load store stock', error);
    return NextResponse.json({ error: 'Failed to load stock.' }, { status: 500 });
  }
}
