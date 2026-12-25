
import Container from "@/components/ui/Container";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#F0E9FF] via-[#F5F0FF] to-[#EDEBFF] py-10 sm:py-14 lg:py-20 2xl:py-24">
      <Container>
        <div className="relative grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12 2xl:gap-16">
          <HeroContent />
          <HeroImage />
        </div>
      </Container>
    </section>
  );
}
