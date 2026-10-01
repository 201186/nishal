import { MainLayout } from "@/components/layout";
import Hero from "@/sections/home/Hero";
import QuickAccess from "@/sections/home/QuickAccess";
import Standards from "@/sections/home/Standards";
import WhatYouCanLearn from "@/sections/home/WhatYouCanLearn";

export default function HomePage() {
  return (
    <MainLayout>
      {/* Hero */}
      <Hero />

      {/* Quick Access */}
      <QuickAccess />

      {/* Standards */}
      <Standards />

      {/* What You Can Learn */}
      <WhatYouCanLearn />
    </MainLayout>
  );
}