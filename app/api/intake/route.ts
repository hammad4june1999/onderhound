import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Log the intake data for now (in production, save to database)
    console.log('Intake submission received:', {
      timestamp: new Date().toISOString(),
      company: body.companyName,
      email: body.email,
      package: body.package,
      data: body
    });
    
    // In production, you would:
    // 1. Save to Airtable/database
    // 2. Send confirmation email
    // 3. Send internal notification
    // 4. Create account in system
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return NextResponse.json({ 
      success: true, 
      message: 'Intake succesvol ontvangen',
      nextSteps: 'U ontvangt binnen 24 uur uw login gegevens per e-mail.'
    });
    
  } catch (error) {
    console.error('Error processing intake:', error);
    return NextResponse.json(
      { success: false, message: 'Er is een fout opgetreden' },
      { status: 500 }
    );
  }
}