
import Container from "@/components/ui/Container";
import StandardCard from "./StandardCard";
import { standards } from "./data";

export default function Standards() {
  return (
    <section
      id="standards"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF8] via-[#FFFAF2] to-[#FFF7ED] py-12 sm:py-16 lg:py-20 2xl:py-24"
    >
      <Container>
        {/* Section Header */}
        <div className="relative mx-auto max-w-3xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-4 py-2 text-xs font-bold text-purple-700 shadow-sm sm:px-5 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-purple-500" />
            ધોરણ 1 થી 8
          </span>

          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:mt-5 sm:text-3xl md:text-4xl lg:text-5xl">
            તમારું ધોરણ{" "}
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
              પસંદ કરો
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8 lg:text-lg">
            તમારા ધોરણ માટે ઉપલબ્ધ શૈક્ષણિક સામગ્રી, વિષયો અને Learning
            Activities જોવા માટે ધોરણ પસંદ કરો.
          </p>
        </div>

        {/* Standard Cards */}
        <div className="relative mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-4 lg:gap-6 2xl:gap-7">
          {standards.map((standard) => (
            <StandardCard
              key={standard.id}
              {...standard}
            />
          ))}
        </div>

        {/* Bottom Note */}
        <div className="relative mt-8 text-center sm:mt-10">
          <p className="text-xs font-medium text-slate-500 sm:text-sm">
            🌈 શીખો, સમજો અને દરરોજ આગળ વધો!
          </p>
        </div>
      </Container>
    </section>
  );
}
