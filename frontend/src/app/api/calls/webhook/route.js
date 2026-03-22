import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const payload = await request.json();
    
    // Vapi sends different types of events
    const { type, message } = payload;
    
    console.log(`[VAPI WEBHOOK] Received event type: ${type}`);

    switch (type) {
      case 'status-update':
        // Update call status in database (e.g., ringing, in-progress, completed)
        console.log(`Call ${message.call.id} status changed to ${message.status}`);
        break;
        
      case 'end-of-call-report':
        // Save recording URL, transcript, cost, and summary to our database
        const { recordingUrl, transcript, summary, cost } = message;
        console.log(`Call completed. Cost: $${cost}. Recording: ${recordingUrl}`);
        // await prisma.call.update({ ... })
        break;
        
      case 'tool-calls':
        // Handle custom tool calls triggered by the AI (e.g., "book_appointment")
        // const { toolCallList } = message;
        // return tool results
        break;
        
      default:
        console.log(`Unhandled Vapi event type: ${type}`);
    }
    
    // Vapi expects a 200/201 response to acknowledge receipt
    return NextResponse.json({ success: true, received: true }, { status: 200 });
    
  } catch (error) {
    console.error('Vapi Webhook Error:', error);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}
