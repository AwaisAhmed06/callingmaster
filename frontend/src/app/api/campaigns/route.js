import { NextResponse } from 'next/server';
import { readDB, writeDB } from '../db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const db = readDB();
  return NextResponse.json({ campaigns: db.campaigns });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const db = readDB();
    
    const newCampaign = {
      id: Date.now(),
      name: body.name || 'New Campaign',
      agent: body.agent,
      status: 'draft',
      contacts: body.contacts || 0,
      completed: 0,
      conversion: 0
    };
    
    db.campaigns.push(newCampaign);
    writeDB(db);
    
    return NextResponse.json({ campaign: newCampaign }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create campaign' }, { status: 500 });
  }
}

