"use client";
import { useState } from "react";

export default function Home() {
  const [content, setContent] = useState("");
  const [ttl, setTtl] = useState("");
  const [maxViews, setMaxViews] = useState("");
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!content) return;
    setLoading(true);
    try {
      const res = await fetch("/api/pastes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content,
          ttl_seconds: ttl ? parseInt(ttl) : undefined,
          max_views: maxViews ? parseInt(maxViews) : undefined,
        }),
      });
      const data = await res.json();
      setUrl(data.url);
    } catch (e) {
      alert("Error creating paste");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-2">Paste Content</label>
          <textarea
            className="w-full h-80 p-4 font-mono text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-black"
            placeholder="// Paste or type your code/text here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Expiry (Seconds)</label>
            <input
              type="number"
              className="w-full p-2.5 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-black"
              placeholder="Optional (e.g. 3600)"
              value={ttl}
              onChange={(e) => setTtl(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Max Views</label>
            <input
              type="number"
              className="w-full p-2.5 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-black"
              placeholder="Optional (e.g. 5)"
              value={maxViews}
              onChange={(e) => setMaxViews(e.target.value)}
            />
          </div>
        </div>

        <button
          onClick={handleCreate}
          disabled={loading}
          className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-lg shadow-blue-200 transition-all active:scale-[0.98] disabled:bg-slate-300"
        >
          {loading ? "Generating..." : "Generate Shareable Link"}
        </button>

        {url && (
          <div className="mt-8 p-6 bg-blue-50 border border-blue-100 rounded-xl animate-in fade-in slide-in-from-bottom-2 duration-300">
            <h3 className="text-blue-900 font-bold mb-2 flex items-center gap-2">
              🚀 Your Paste is Live!
            </h3>
            <div className="flex items-center gap-2 bg-white p-3 border border-blue-200 rounded-lg overflow-hidden">
              <code className="text-blue-600 text-sm flex-1 truncate">{url}</code>
              <button 
                onClick={() => { navigator.clipboard.writeText(url); alert("Copied!"); }}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-xs font-bold hover:bg-blue-200"
              >
                Copy
              </button>
              <a href={url} target="_blank" className="bg-blue-600 text-white px-3 py-1 rounded text-xs font-bold hover:bg-blue-700">
                Open
              </a>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}