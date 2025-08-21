import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    // Extract required fields
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const universityId = formData.get('universityId') as string;
    const email = formData.get('email') as string;
    
    // Basic validation
    if (!firstName || !lastName || !universityId || !email) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Handle CV file upload
    let cvFileUrl = null;
    const cvFile = formData.get('cvFile') as File | null;
    
    if (cvFile && cvFile.size > 0) {
      try {
        // Create a unique filename
        const fileExtension = cvFile.name.split('.').pop();
        const uniqueFileName = `${universityId}-${Date.now()}.${fileExtension}`;
        
        // Convert file to buffer
        const arrayBuffer = await cvFile.arrayBuffer();
        const fileBuffer = new Uint8Array(arrayBuffer);
        
        // Upload to Supabase Storage
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
        
        const storageResponse = await fetch(`${supabaseUrl}/storage/v1/object/cv-files/${uniqueFileName}`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${supabaseKey}`,
            'Content-Type': cvFile.type,
          },
          body: fileBuffer
        });

        if (storageResponse.ok) {
          // Get the public URL for the uploaded file
          cvFileUrl = `${supabaseUrl}/storage/v1/object/public/cv-files/${uniqueFileName}`;
          console.log('CV file uploaded successfully:', cvFileUrl);
        } else {
          const storageError = await storageResponse.text();
          console.error('File upload failed:', storageError);
          // Continue with registration even if file upload fails
        }
      } catch (fileError) {
        console.error('File upload error:', fileError);
        // Continue with registration even if file upload fails
      }
    }

    // Prepare the registration data
    const registrationData = {
      first_name: firstName,
      last_name: lastName,
      university_level: formData.get('universityLevel') as string || '',
      gender: formData.get('gender') as string || '',
      university_id: universityId,
      major: formData.get('major') as string || '',
      availability_251: formData.get('availability251') as string || '',
      phone_number: formData.get('phoneNumber') as string || '',
      country_code: formData.get('countryCode') as string || '+966',
      email: email,
      gaming_relation: formData.get('gamingRelation') as string || '',
      attended_gaming_events: formData.get('attendedGamingEvents') as string || '',
      first_choice: formData.get('firstChoice') as string || '',
      first_choice_reason: formData.get('firstChoiceReason') as string || '',
      second_choice: formData.get('secondChoice') as string || '',
      second_choice_reason: formData.get('secondChoiceReason') as string || '',
      third_choice: formData.get('thirdChoice') as string || '',
      third_choice_reason: formData.get('thirdChoiceReason') as string || '',
      current_team_status: formData.get('currentTeamStatus') as string || '',
      event_name_and_role: formData.get('currentEventAndRole') as string || '',
      linkedin_profile: formData.get('linkedinProfile') as string || '',
      notes: formData.get('notes') as string || '',
      cv_file_url: cvFileUrl, // Store the uploaded file URL
      // Committee-specific questions
      tech_interest_and_experience: formData.get('techInterestAndExperience') as string || '',
      marketing_tools: formData.get('marketingTools') as string || '',
      content_creation_experience: formData.get('contentCreationExperience') as string || '',
      pmo_team_management: formData.get('pmoTeamManagement') as string || '',
      pmo_financial_management: formData.get('pmoFinancialManagement') as string || '',
      pr_connections: formData.get('prConnections') as string || '',
      logistics_event_experience: formData.get('logisticsEventExperience') as string || '',
      logistics_communication_skills: formData.get('logisticsCommunicationSkills') as string || '',
      stage_team_management: formData.get('stageTeamManagement') as string || '',
      hackathon_experience: formData.get('hackathonParticipation') as string || '',
    };

    // Use direct fetch to Supabase REST API instead of the client library
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    const response = await fetch(`${supabaseUrl}/rest/v1/registrations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${supabaseKey}`,
        'apikey': supabaseKey!,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(registrationData)
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Direct API error:', errorData);
      
      // Handle specific errors
      if (response.status === 409 || errorData.includes('duplicate')) {
        // Check which field caused the duplicate
        if (errorData.includes('university_id')) {
          return NextResponse.json(
            { error: 'University ID already registered', field: 'universityId' },
            { status: 409 }
          );
        } else if (errorData.includes('email')) {
          return NextResponse.json(
            { error: 'Email already registered', field: 'email' },
            { status: 409 }
          );
        }
        return NextResponse.json(
          { error: 'University ID or email already registered' },
          { status: 409 }
        );
      }
      
      return NextResponse.json(
        { error: 'Registration failed', details: errorData },
        { status: 500 }
      );
    }

    // Success
    return NextResponse.json(
      { 
        success: true,
        message: 'Registration submitted successfully',
        cvUploaded: cvFileUrl ? true : false,
        timestamp: new Date().toISOString()
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { 
      status: 'Registration API is running - Direct REST API version',
      timestamp: new Date().toISOString()
    },
    { status: 200 }
  );
}