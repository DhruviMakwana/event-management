import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EventLux | Unforgettable Premium Event Management",
  description: "Elite event management agency for weddings, corporate galas, and luxury celebrations. We create unforgettable experiences with precision and passion.",
  keywords: ["event management", "wedding planning", "corporate events", "luxury party planner", "concert production"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="relative">
        <div className="bg-mesh" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
