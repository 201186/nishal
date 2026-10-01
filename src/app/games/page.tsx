import type { Metadata } from "next";

import { MainLayout } from "@/components/layout";

import Hero from "@/sections/games/Hero/Hero";
import Standards from "@/sections/games/Standards/Standards";

export const metadata: Metadata = {
  title: "Educational Games",
  description:
    "Explore fun and interactive educational games for students from Standard 1 to 8 on Nishal.",
  alternates: {
    canonical: "/games",
  },
  openGraph: {
    title: "Educational Games | Nishal",
    description:
      "Explore fun and interactive educational games for students from Standard 1 to 8 on Nishal.",
    url: "/games",
    siteName: "Nishal",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Educational Games | Nishal",
    description:
      "Explore fun and interactive educational games for students from Standard 1 to 8 on Nishal.",
  },
};

export default function GamesPage() {
  return (
    <MainLayout>
      <main className="min-h-screen bg-slate-50">
        <Hero />

        <section className="relative">
          <Standards />
        </section>
      </main>
    </MainLayout>
  );
}