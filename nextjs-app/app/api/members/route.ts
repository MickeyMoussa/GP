import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabase';

export async function GET(request: NextRequest) {
  try {
    console.log('Starting to fetch members from API...');
    
    // Use manual join approach (more reliable)
    const result = await supabase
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
      `)
      .order('En_First_Name', { ascending: true });

    if (result.error) {
      console.error('Supabase error:', result.error);
      return NextResponse.json(
        { error: `Database error: ${result.error.message}` },
        { status: 500 }
      );
    }

    // Fetch committee data separately
    const committeeIds = [...new Set(result.data?.map(m => m["Committee ID"]).filter(Boolean))];
    let committees: any[] = [];
    
    if (committeeIds.length > 0) {
      const committeeResult = await supabase
        .from('Committee')
        .select('"Committe Id", Name')
        .in('"Committe Id"', committeeIds);
      
      if (committeeResult.error) {
        console.error('Committee fetch error:', committeeResult.error);
        // Continue without committee data
      } else {
        committees = committeeResult.data || [];
      }
    }

    // Combine the data with proper typing
    const membersWithCommittees = (result.data || []).map(member => ({
      Member_Id: member.Member_Id,
      En_First_Name: member.En_First_Name,
      Ar_First_Name: member.Ar_First_Name,
      En_Last_Name: member.En_Last_Name,
      Ar_Last_Name: member.Ar_Last_Name,
      En_Role: member.En_Role,
      Ar_Role: member.Ar_Role,
      "Committee ID": member["Committee ID"],
      Committee: committees.find(c => c["Committe Id"] === member["Committee ID"]) || null
    }));

    console.log('Successfully fetched members from API:', membersWithCommittees.length, 'records');
    
    return NextResponse.json({
      success: true,
      data: membersWithCommittees,
      count: membersWithCommittees.length
    });

  } catch (error: any) {
    console.error('API error fetching members:', error);
    return NextResponse.json(
      { error: `Connection error: ${error?.message || String(error)}` },
      { status: 500 }
    );
  }
}