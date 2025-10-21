import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabase';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const idPattern = /^\d{10}$/;

export async function POST(request: Request) {
  try {
    const payload = await request.json();

    const requiredStringFields = [
      'first_name',
      'last_name',
      'email',
      'city',
      'field_of_study',
      'university',
      'id_number',
    ];

    const missingField = requiredStringFields.find(
      (field) => typeof payload[field] !== 'string' || payload[field].trim() === ''
    );

    if (missingField) {
      return NextResponse.json(
        { error: `Missing or invalid field: ${missingField}` },
        { status: 400 }
      );
    }

    if (!emailPattern.test(payload.email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    if (!idPattern.test(payload.id_number)) {
      return NextResponse.json(
        { error: 'Invalid ID number. Expected 10 digits.' },
        { status: 400 }
      );
    }

    const age = Number(payload.age);
    if (!Number.isFinite(age) || age < 10 || age > 100) {
      return NextResponse.json(
        { error: 'Invalid age provided.' },
        { status: 400 }
      );
    }

    if (typeof payload.has_team !== 'boolean') {
      return NextResponse.json(
        { error: 'Invalid team status provided.' },
        { status: 400 }
      );
    }

    if (payload.terms_accepted !== true) {
      return NextResponse.json(
        { error: 'Terms and conditions must be accepted before submission.' },
        { status: 400 }
      );
    }

    const record = {
      first_name: payload.first_name.trim(),
      last_name: payload.last_name.trim(),
      email: payload.email.trim().toLowerCase(),
      city: payload.city.trim(),
      field_of_study: payload.field_of_study.trim(),
      university: payload.university.trim(),
      has_team: payload.has_team,
      team_name: payload.team_name ? String(payload.team_name).trim() : null,
      id_number: payload.id_number.trim(),
      age,
      country_code: payload.country_code ? String(payload.country_code).trim() : null,
      phone_number: payload.phone_number ? String(payload.phone_number).trim() : null,
      accessibility_needs: payload.accessibility_needs ? String(payload.accessibility_needs).trim() : null,
      language_preference: payload.language_preference === 'ar' ? 'ar' : 'en',
      terms_accepted: true,
    };

    const { error } = await supabase.from('she_jam_registrations').insert([record]);

    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json(
        { error: 'Unable to save registration at the moment.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Registration stored successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('SheJam registration API error:', error);
    return NextResponse.json(
      { error: 'Invalid request payload' },
      { status: 400 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { status: 'SheJam registration API ready' },
    { status: 200 }
  );
}
