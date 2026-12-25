
import { Logo, Container } from "@/components/ui";
import Navigation from "./Navigation";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-emerald-200/70 bg-gradient-to-r from-emerald-100 via-teal-50 to-lime-50 shadow-sm">

      {/* Top Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-lime-400" />

      <Container>
        <div className="relative flex h-[64px] items-center justify-between sm:h-[72px] lg:h-[80px] xl:h-[84px] 2xl:h-[92px]">

          {/* Logo */}
          <div className="relative z-10 shrink-0">
            <Logo />
          </div>

          {/* Desktop / TV Navigation */}
          <Navigation />

          {/* Mobile Navigation */}
          <MobileMenu />

        </div>
      </Container>
    </header>
  );
}
