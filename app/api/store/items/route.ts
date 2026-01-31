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
