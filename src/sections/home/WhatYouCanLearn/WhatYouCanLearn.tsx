
import Container from "@/components/ui/Container";
import WhatYouCanLearnCard from "./WhatYouCanLearnCard";
import { whatYouCanLearnItems } from "./data";

export default function WhatYouCanLearn() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F5F0FF] via-[#FAF7FF] to-[#F0FBF5] py-12 sm:py-16 lg:py-20 2xl:py-24">
      <Container>
        {/* Section Header */}
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/90 px-4 py-2 text-xs font-bold text-purple-700 shadow-sm sm:px-5 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-purple-500" />
            શીખો અને પ્રેક્ટિસ કરો
          </span>

          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:mt-5 sm:text-3xl md:text-4xl lg:text-5xl">
            નિશાળ પર શું{" "}
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-emerald-500 bg-clip-text text-transparent">
              શીખી શકો?
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8 lg:text-lg">
            શીખવા, પ્રેક્ટિસ કરવા અને નવા concepts સમજવા માટે નિશાળ પર
            ઉપલબ્ધ વિવિધ શૈક્ષણિક સંસાધનોનો ઉપયોગ કરો.
          </p>
        </div>

        {/* Cards */}
        <div className="relative mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-3 lg:gap-6 2xl:gap-7">
          {whatYouCanLearnItems.map((item) => (
            <WhatYouCanLearnCard
              key={item.title}
              {...item}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
