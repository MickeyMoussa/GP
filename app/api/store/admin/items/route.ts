import { NextResponse } from 'next/server';

import { supabaseServer } from '@/lib/supabaseServer';

export async function GET() {
  try {
    const { data, error } = await supabaseServer
      .from('store_item_visibility')
      .select('item_id,is_visible');

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ items: data ?? [] });
  } catch (error) {
    console.error('Failed to load store item visibility', error);
    return NextResponse.json(
      { error: 'Failed to load item visibility.' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const payload = await request.json();
    const itemId = typeof payload?.itemId === 'string' ? payload.itemId : null;
    const isVisible = typeof payload?.isVisible === 'boolean' ? payload.isVisible : null;

    if (!itemId || isVisible === null) {
      return NextResponse.json({ error: 'Missing item visibility.' }, { status: 400 });
    }

    const { data, error } = await supabaseServer
      .from('store_item_visibility')
      .upsert({ item_id: itemId, is_visible: isVisible }, { onConflict: 'item_id' })
      .select('item_id,is_visible')
      .limit(1);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ item: data?.[0] ?? null });
  } catch (error) {
    console.error('Failed to update store item visibility', error);
    return NextResponse.json(
      { error: 'Failed to update item visibility.' },
      { status: 500 }
    );
  }
}
