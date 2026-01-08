import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabase';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobilePattern = /^[0-9+\-\s()]+$/;

export async function POST(request: Request) {
  try {
    const payload = await request.json();

    // Validate required fields based on Shejam table structure
    const requiredStringFields = [
      'full_name',
      'email', 
      'mobile_number'
    ];

    const missingField = requiredStringFields.find(
      (field) => typeof payload[field] !== 'string' || payload[field].trim() === ''
    );

    // if (missingField) {
    //   return NextResponse.json(
    //     { error: `Missing or invalid field: ${missingField}` },
    //     { status: 400 }
    //   );
    // }

    // Validate email format
    if (!emailPattern.test(payload.email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Validate mobile number format
    if (!mobilePattern.test(payload.mobile_number)) {
      return NextResponse.json(
        { error: 'Invalid mobile number format' },
        { status: 400 }
      );
    }

    // Validate required boolean fields
    // if (typeof payload.is_uni_student !== 'boolean') {
    //   return NextResponse.json(
    //     { error: 'is_uni_student must be true or false' },
    //     { status: 400 }
    //   );
    // }

    if (typeof payload.has_team !== 'boolean') {
      return NextResponse.json(
        { error: 'has_team must be true or false' },
        { status: 400 }
      );
    }

    // Validate age if provided (optional field)
    let age = null;
    if (payload.age !== undefined && payload.age !== null && payload.age !== '') {
      age = Number(payload.age);
      if (!Number.isFinite(age) || age < 10 || age > 100) {
        return NextResponse.json(
          { error: 'Age must be a number between 10 and 100' },
          { status: 400 }
        );
      }
    }

    // Prepare the record for insertion
    const record = {
      full_name: payload.full_name.trim(),
      email: payload.email.trim().toLowerCase(),
      mobile_number: payload.mobile_number.trim(),
      city: payload.city && payload.city.trim() ? payload.city.trim() : null,
      specialty: payload.specialty && payload.specialty.trim() ? payload.specialty.trim() : null,
      is_uni_student: payload.is_uni_student,
      university_name: payload.university_name && payload.university_name.trim() ? 
        payload.university_name.trim() : null,
      has_team: payload.has_team,
      team_name: payload.team_name && payload.team_name.trim() ? 
        payload.team_name.trim() : null,
      age,
      additional_info: payload.additional_info && payload.additional_info.trim() ? 
        payload.additional_info.trim() : null,
    };

    // Insert into Shejam table
    const { error } = await supabase.from('shejam').insert([record]);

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
