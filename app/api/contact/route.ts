import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Log the contact form submission
    console.log('Contact form submission:', {
      timestamp: new Date().toISOString(),
      name: body.name,
      email: body.email,
      subject: body.subject,
      message: body.message
    });
    
    // In production, you would:
    // 1. Save to Airtable/database
    // 2. Send notification to support team
    // 3. Send confirmation email to user
    // 4. Maybe create a support ticket
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return NextResponse.json({ 
      success: true, 
      message: 'Bericht succesvol verzonden',
      ticketId: `OC-${Date.now()}` // Generate a simple ticket ID
    });
    
  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { success: false, message: 'Er is een fout opgetreden' },
      { status: 500 }
    );
  }
}