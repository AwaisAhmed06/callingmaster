import { NextResponse } from 'next/server';
import { readDB, writeDB } from '../db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const db = readDB();
  return NextResponse.json({ agents: db.agents });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const db = readDB();
    
    const newAgent = {
      id: Date.now(),
      name: body.name || 'New Agent',
      desc: body.desc || 'Custom AI Agent',
      voice: body.voice || 'Alloy',
      lang: body.lang || 'en',
      status: 'active',
      calls: 0
    };
    
    db.agents.push(newAgent);
    writeDB(db);
    
    return NextResponse.json({ agent: newAgent }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create agent' }, { status: 500 });
  }
}

