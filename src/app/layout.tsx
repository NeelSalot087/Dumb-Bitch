import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/lenis-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Recovery Portal",
  description: "A very soft universe.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased selection:bg-rose-300 selection:text-white`}>
        <LenisProvider>
          {/* Ambient Holi Clouds (Very Soft) */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 mix-blend-multiply">
            <div className="holi-cloud bg-[#ff99aa]/60" style={{ width: '70vw', height: '70vw', top: '-20%', left: '-10%', animationDelay: '0s' }} />
            <div className="holi-cloud bg-[#ffb366]/40" style={{ width: '85vw', height: '60vw', top: '10%', right: '-20%', animationDelay: '-5s' }} />
            <div className="holi-cloud bg-[#b399ff]/50" style={{ width: '65vw', height: '65vw', bottom: '-20%', left: '20%', animationDelay: '-12s' }} />
            <div className="holi-cloud bg-[#99e5ff]/50" style={{ width: '80vw', height: '80vw', top: '30%', left: '40%', animationDelay: '-18s' }} />
            <div className="holi-cloud bg-[#fdff99]/40" style={{ width: '60vw', height: '60vw', top: '50%', left: '-20%', animationDelay: '-22s' }} />
          </div>

          {/* Subtle animated grain texture overlay */}
          <div className="texture-grain" />

          <div className="relative z-10">
            {children}
          </div>
        </LenisProvider>
      </body>
    </html>
  );
}
