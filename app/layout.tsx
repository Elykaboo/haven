import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { TripProvider } from "@/context/TripContext";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "Haven — Find your haven. Plan your escape.",
  description:
    "AI-powered vacation planner. Describe your ideal trip and get curated, personalized recommendations for where to stay, what to do, where to eat, and how to get around.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full bg-stone-50 font-sans antialiased">
        <TripProvider>{children}</TripProvider>
      </body>
    </html>
  );
}
