import Container from "@/components/ui/Container";
import WhatYouCanLearnCard from "./WhatYouCanLearnCard";
import { whatYouCanLearnItems } from "./data";

export default function WhatYouCanLearn() {
  return (
    <section className="py-20 lg:py-24">
      <Container>
        {/* Section Header */}
        <div className="text-center">
          <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            શીખો અને પ્રેક્ટિસ કરો
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            નિશાળ પર શું શીખી શકો?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            શીખવા, પ્રેક્ટિસ કરવા અને નવા concepts સમજવા માટે નિશાળ પર
            ઉપલબ્ધ વિવિધ શૈક્ષણિક સંસાધનોનો ઉપયોગ કરો.
          </p>
        </div>

        {/* Cards */}
       <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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