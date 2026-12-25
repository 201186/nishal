
import StandardsGrid from "./StandardsGrid";

export default function Standards() {
  return (
    <section
      id="standards"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#EAFBF2] via-[#F5FBF5] to-[#FFF9F0] py-12 sm:py-16 lg:py-20 2xl:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10 lg:mb-12">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-4 py-2 text-xs font-bold text-emerald-700 shadow-sm sm:px-5 sm:text-sm">
            <span>🎓</span>
            <span>ધોરણ પ્રમાણે રમતો</span>
          </div>

          {/* Heading */}
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:mt-5 sm:text-3xl md:text-4xl lg:text-5xl">
            તમારું ધોરણ{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-purple-600 bg-clip-text text-transparent">
              પસંદ કરો
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8 lg:text-lg">
            તમારું ધોરણ પસંદ કરો અને દરેક વિષય માટેની
            ઇન્ટરએક્ટિવ શૈક્ષણિક રમતો દ્વારા
            રમતાં રમતાં શીખવાનું શરૂ કરો.
          </p>

          {/* Highlights */}
          <div className="mt-5 flex flex-wrap justify-center gap-2 sm:mt-6 sm:gap-3">
            <span className="rounded-full border border-emerald-100 bg-white/90 px-3 py-2 text-xs font-semibold text-emerald-700 shadow-sm sm:px-4">
              📚 ધોરણ 1–8
            </span>

            <span className="rounded-full border border-purple-100 bg-white/90 px-3 py-2 text-xs font-semibold text-purple-700 shadow-sm sm:px-4">
              🎮 ઇન્ટરએક્ટિવ રમતો
            </span>

            <span className="rounded-full border border-orange-100 bg-white/90 px-3 py-2 text-xs font-semibold text-orange-700 shadow-sm sm:px-4">
              ⭐ રમત દ્વારા શીખો
            </span>
          </div>
        </div>

        {/* Standards Grid */}
        <StandardsGrid />

      </div>
    </section>
  );
}
