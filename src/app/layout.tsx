
import type { Metadata, Viewport } from "next";
import { Geist, Noto_Sans_Gujarati } from "next/font/google";
import "./globals.css";

import StandardProvider from "@/providers/StandardProvider";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const gujaratiFont = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  variable: "--font-gujarati",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#EAF5FF",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nishal.org"),

  title: {
    default: "Nishal – Educational Resources",
    template: "%s | Nishal",
  },

  description:
    "Explore educational content, learning activities, educational games, and articles for students and teachers.",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Nishal – Educational Resources",
    description:
      "Explore educational content, learning activities, educational games, and articles for students and teachers.",
    url: "https://nishal.org",
    siteName: "Nishal",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Nishal – Educational Resources",
    description:
      "Explore educational content, learning activities, educational games, and articles for students and teachers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="gu">
      <body
        className={`${geist.variable} ${gujaratiFont.variable} ${geist.className}`}
      >
        <StandardProvider>
          {children}
        </StandardProvider>
      </body>
    </html>
  );
}
