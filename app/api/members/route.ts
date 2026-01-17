import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

type CommitteeId = number | string;

type MemberRow = {
  Member_Id: number | string;
  En_First_Name: string | null;
  Ar_First_Name: string | null;
  En_Last_Name: string | null;
  Ar_Last_Name: string | null;
  En_Role: string | null;
  Ar_Role: string | null;
  'Committee ID': CommitteeId | null;
};

type CommitteeRow = {
  'Committe Id': CommitteeId;
  Name: string | null;
};

export async function GET(request: Request) {
  try {
    console.log('Starting to fetch members from API...');
    const { searchParams } = new URL(request.url);
    const emailParam = searchParams.get('email');
    const normalizedEmail = emailParam?.trim().toLowerCase() || null;
    
    // Use manual join approach (more reliable)
    let query = supabase
      .from('GamingPlusMember')
      .select(`
        Member_Id, 
        En_First_Name,
        Ar_First_Name, 
        En_Last_Name,
        Ar_Last_Name, 
        En_Role,
        Ar_Role,
        "Committee ID"
      `);

    if (normalizedEmail) {
      query = query.ilike('Email', normalizedEmail).limit(1);
    } else {
      query = query.order('En_First_Name', { ascending: true });
    }

    const result = await query;

    if (result.error) {
      console.error('Supabase error:', result.error);
      return NextResponse.json(
        { error: `Database error: ${result.error.message}` },
        { status: 500 }
      );
    }

    // Fetch committee data separately
    const committeeIds = [
      ...new Set(
        (result.data as MemberRow[] | null | undefined)
          ?.map((member) => member['Committee ID'])
          .filter((id): id is CommitteeId => id !== null && id !== undefined) ?? []
      ),
    ];
    let committees: CommitteeRow[] = [];
    
    if (committeeIds.length > 0) {
      const committeeResult = await supabase
        .from('Committee')
        .select('"Committe Id", Name')
        .in('"Committe Id"', committeeIds);
      
      if (committeeResult.error) {
        console.error('Committee fetch error:', committeeResult.error);
        // Continue without committee data
      } else {
        committees = (committeeResult.data as CommitteeRow[] | null) || [];
      }
    }

    // Combine the data with proper typing
    const membersWithCommittees = ((result.data as MemberRow[] | null) || []).map((member) => ({
      Member_Id: member.Member_Id,
      En_First_Name: member.En_First_Name,
      Ar_First_Name: member.Ar_First_Name,
      En_Last_Name: member.En_Last_Name,
      Ar_Last_Name: member.Ar_Last_Name,
      En_Role: member.En_Role,
      Ar_Role: member.Ar_Role,
      "Committee ID": member["Committee ID"],
      Committee:
        committees.find((committee) => committee['Committe Id'] === member['Committee ID']) || null,
    }));

    console.log('Successfully fetched members from API:', membersWithCommittees.length, 'records');
    
    return NextResponse.json({
      success: true,
      data: membersWithCommittees,
      count: membersWithCommittees.length
    });

  } catch (error: unknown) {
    console.error('API error fetching members:', error);
    return NextResponse.json(
      { error: `Connection error: ${error instanceof Error ? error.message : String(error)}` },
      { status: 500 }
    );
  }
}
