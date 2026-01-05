import "./globals.css";
import Link from "next/link";
import Script from "next/script";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        {/* Google Maps JS */}
        <Script
          src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_API_KEY}&libraries=places`}
          strategy="afterInteractive"
        />

        {/* GLOBAL HEADER */}
        <header className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="text-xl">🤖</span>
              <span>DIMA AI</span>
            </Link>
          </div>
        </header>

        <main className="pt-20 min-h-screen">{children}</main>
      </body>
    </html>
  );
}
