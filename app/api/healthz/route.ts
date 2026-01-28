import { NextResponse } from 'next/server';
// This goes up 3 levels from 'healthz' folder to find 'lib'
import { redis } from '../../../lib/redis';

export async function GET() {
  try {
    // This pings your Upstash database
    await redis.ping();
    return NextResponse.json({ ok: true });
  } catch (error: any) {
    return NextResponse.json({ 
      ok: false, 
      error: "Database connection failed. Check your .env.local token." 
    }, { status: 500 });
  }
}