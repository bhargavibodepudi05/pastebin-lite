import { redis } from "../../../lib/redis";
import { notFound } from "next/navigation";

export default async function Page({ params }: { params: { id: string } }) {
  const { id } = params;
  
  // 1. Fetch data
  const data: any = await redis.get(`paste:${id}`);

  // 2. Check if it exists
  if (!data) notFound();

  // 3. Check Expiry
  if (data.expires_at && Date.now() > data.expires_at) {
    await redis.del(`paste:${id}`);
    notFound();
  }

  // 4. Check View Limit
  if (data.max_views !== null && data.views_count >= data.max_views) {
    notFound();
  }

  // 5. IMPORTANT: Update the count and SAVE it back to Redis
  data.views_count += 1;
  await redis.set(`paste:${id}`, JSON.stringify(data));

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <div className="bg-slate-900 rounded-xl shadow-2xl overflow-hidden border border-slate-800">
        <div className="bg-slate-800 px-4 py-2 flex items-center justify-between border-b border-slate-700">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-xs font-mono text-slate-400">viewing_{id}.txt</span>
        </div>
        
        <div className="p-6 overflow-auto max-h-[70vh]">
          <pre className="text-slate-200 font-mono text-sm leading-relaxed whitespace-pre-wrap break-all">
            {data.content}
          </pre>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-slate-500 uppercase tracking-widest">
        {data.max_views && (
          <div className="bg-white px-3 py-1.5 border rounded-full shadow-sm">
            Views: {data.views_count} / {data.max_views}
          </div>
        )}
      </div>
    </main>
  );
}