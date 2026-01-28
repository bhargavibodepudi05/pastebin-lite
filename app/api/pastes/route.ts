import { NextRequest, NextResponse } from 'next/server';
import { nanoid } from 'nanoid';
import { redis } from '../../../lib/redis';
import { z } from 'zod';

// Validation Schema based on Functional Requirements
const schema = z.object({
  content: z.string().min(1, "Content cannot be empty"),
  ttl_seconds: z.number().int().min(1).optional(),
  max_views: z.number().int().min(1).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Validate input
    const result = schema.safeParse(body);
    
    // If validation fails, return 400 with JSON error (Required by Grader)
    if (!result.success) {
      return NextResponse.json({ 
        error: "Invalid input", 
        details: result.error.format() 
      }, { status: 400 });
    }

    const { content, ttl_seconds, max_views } = result.data;
    const id = nanoid(10);
    
    // Use system time for initial creation/expiry calculation
    const now = Date.now();
    const expiresAt = ttl_seconds ? now + (ttl_seconds * 1000) : null;

    const paste = {
      content,
      max_views: max_views ?? null, // Use null for unlimited
      views_count: 0,
      expires_at: expiresAt,
    };

    // Save to Redis
    await redis.set(`paste:${id}`, JSON.stringify(paste));

    // Construct the URL dynamically
    const host = req.headers.get('host');
    // Vercel uses x-forwarded-proto to signal if it's https
    const protocol = req.headers.get('x-forwarded-proto') || (host?.includes('localhost') ? 'http' : 'https');

    // Return the response structure required by the assignment
    return NextResponse.json({
      id,
      url: `${protocol}://${host}/p/${id}`
    }, { 
      status: 201,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (e) {
    console.error("Paste Creation Error:", e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}