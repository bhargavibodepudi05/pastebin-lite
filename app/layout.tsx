import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 min-h-screen" style={{ margin: 0, padding: 0 }}>
        <nav className="w-full bg-white border-b" style={{ height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
          <div style={{ width: '100%', maxWidth: '896px', display: 'flex', justifyContent: 'space-between', padding: '0 20px' }}>
            <h1 style={{ fontWeight: 'bold', color: '#2563eb', fontSize: '1.25rem' }}>PASTEBIN-LITE</h1>
            <a href="/" style={{ fontSize: '0.875rem', color: '#64748b', textDecoration: 'none' }}>+ New Paste</a>
          </div>
        </nav>
        
        {/* This container forces the content to stay centered and out of the corner */}
        <main style={{ maxWidth: '896px', margin: '0 auto', padding: '0 20px' }}>
          {children}
        </main>
      </body>
    </html>
  );
}