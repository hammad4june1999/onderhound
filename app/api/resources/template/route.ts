import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Log the template download request
    console.log('Template download request:', {
      timestamp: new Date().toISOString(),
      name: body.name,
      email: body.email,
      company: body.company
    });
    
    // In production, you would:
    // 1. Save lead to Airtable/database
    // 2. Send email with download links
    // 3. Track conversion from resource to customer
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return NextResponse.json({ 
      success: true, 
      message: 'Download link verzonden naar uw e-mailadres',
      downloadUrl: '/templates/onderhoudscontract-templates.zip' // This would be a real URL in production
    });
    
  } catch (error) {
    console.error('Error processing template download:', error);
    return NextResponse.json(
      { success: false, message: 'Er is een fout opgetreden' },
      { status: 500 }
    );
  }
}