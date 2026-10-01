import { Logo, Container } from "@/components/ui";
import Navigation from "./Navigation";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <Container>
        <div className="flex h-16 items-center justify-between xl:h-20">
          <div className="shrink-0">
            <Logo />
          </div>

          <Navigation />

          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}