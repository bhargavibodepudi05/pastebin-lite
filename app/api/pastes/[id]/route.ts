import { NextRequest, NextResponse } from 'next/server';
import { redis } from '../../../../lib/redis';
import { getCurrentTime } from '../../../../lib/utils';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const data: any = await redis.get(`paste:${params.id}`);
  if (!data) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const now = getCurrentTime(req);

  // Expiry Logic
  if (data.expires_at && now > data.expires_at) {
    await redis.del(`paste:${params.id}`);
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // View Limit Logic
  if (data.max_views !== null && data.views_count >= data.max_views) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Increment views
  data.views_count += 1;
  await redis.set(`paste:${params.id}`, JSON.stringify(data));

  return NextResponse.json({
    content: data.content,
    remaining_views: data.max_views ? Math.max(0, data.max_views - data.views_count) : null,
    expires_at: data.expires_at ? new Date(data.expires_at).toISOString() : null,
  });
}