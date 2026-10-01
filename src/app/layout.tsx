import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

import StandardProvider from "@/providers/StandardProvider";

const geist = Geist({
  subsets: ["latin"],
});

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
    <html lang="en">
      <body className={geist.className}>
        <StandardProvider>{children}</StandardProvider>
      </body>
    </html>
  );
}