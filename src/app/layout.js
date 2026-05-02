import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">
        <nav className="sticky top-0 z-50 bg-white/5 backdrop-blur-lg border-b border-white/10 p-4">
          <div className="container mx-auto flex justify-between items-center">
            <div className="text-2xl font-black tracking-tighter text-white">ET-ASU</div>
            <div className="flex gap-6 items-center">
              <a href="/" className="text-white/70 hover:text-white transition">الرئيسية</a>
              <a href="/about" className="text-white/70 hover:text-white transition">عن المنصة</a>
              <a href="/exam" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-500 transition shadow-lg shadow-blue-500/20">الاختبار</a>
            </div>
          </div>
        </nav>
        <main className="container mx-auto py-12 px-4">{children}</main>
      </body>
    </html>
  );
}