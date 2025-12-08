import type { Metadata } from "next";
import { Bebas_Neue, Poppins, Fira_Code, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SupabaseProvider } from "@/components/providers/supabase-provider";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "ClipCast - Turn Podcasts Into Viral Clips",
  description: "AI-powered podcast clipper that automatically detects viral moments and creates stunning vertical clips for TikTok, YouTube Shorts, and Instagram Reels.",
  keywords: ["podcast", "clips", "viral", "tiktok", "youtube shorts", "instagram reels", "ai"],
  openGraph: {
    title: "ClipCast - Turn Podcasts Into Viral Clips",
    description: "AI-powered podcast clipper that automatically detects viral moments",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${bebasNeue.variable} ${poppins.variable} ${firaCode.variable} ${instrumentSans.variable} font-body antialiased bg-background text-foreground`}>
        <SupabaseProvider>
          {children}
          <Toaster />
        </SupabaseProvider>
      </body>
    </html>
  );
}
