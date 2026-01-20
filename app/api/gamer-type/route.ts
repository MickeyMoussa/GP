import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabaseServer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const { data: visitorData, error: visitorError } = await supabaseServer
      .from('visitors')
      .select('gamerType')
      .eq('email', email)
      .limit(1);

    if (visitorError) {
      console.error('Visitor lookup failed', visitorError);
    }

    let gamerType = visitorData?.[0]?.gamerType ?? null;
    let gamerCode: string | null = null;

    const { data, error } = await supabaseServer
      .from('gamer_test_submissions')
      .select('gamer_segment_label,gamer_segment_code')
      .ilike('email', email)
      .order('created_at', { ascending: false })
      .limit(1);

    if (error) {
      console.error('Gamer type lookup failed', error);
      return NextResponse.json({ gamerType, gamerCode: null });
    }

    const submission = data?.[0];
    const submissionLabel = submission?.gamer_segment_label ?? null;
    const submissionCode = submission?.gamer_segment_code ?? null;

    if (submissionLabel) {
      gamerType = submissionLabel;
    }
    if (submissionCode) {
      gamerCode = submissionCode;
    }

    if (submissionLabel && submissionLabel !== visitorData?.[0]?.gamerType) {
      const { error: updateError } = await supabaseServer
        .from('visitors')
        .update({ gamerType: submissionLabel })
        .eq('email', email);

      if (updateError) {
        console.error('Failed to update visitor gamer type', updateError);
      }
    }

    return NextResponse.json({ gamerType, gamerCode });
  } catch (error) {
    console.error('Gamer type API error', error);
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
