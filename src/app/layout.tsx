import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar, Footer, MobileSidebar } from "@/components/layout";
import { Providers } from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AniStream - Platform Streaming Anime Terbaik",
  description: "Tonton anime favorit Anda dengan kualitas HD. Koleksi lengkap anime sub Indonesia dan dubbing.",
  keywords: ["anime", "streaming", "nonton anime", "anime sub indo"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body
        className={`${inter.variable} font-sans antialiased bg-slate-950 text-white min-h-screen`}
      >
        <Providers>
          <Navbar />
          <MobileSidebar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
