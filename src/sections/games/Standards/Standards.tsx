import StandardsGrid from "./StandardsGrid";

export default function Standards() {
  return (
    <section
      id="standards"
      className="relative overflow-hidden bg-white py-10 sm:py-12 lg:py-16"
    >
      {/* Decorative background */}

      <div className="pointer-events-none absolute -left-24 top-20 h-56 w-56 rounded-full bg-blue-50 blur-3xl" />

      <div className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-violet-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10 lg:mb-12">

          {/* Badge */}

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 shadow-sm sm:text-sm">
            <span>🎓</span>
            <span>ધોરણ પ્રમાણે રમતો</span>
          </div>

          {/* Heading */}

          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            તમારું ધોરણ પસંદ કરો
          </h2>

          {/* Description */}

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            તમારું ધોરણ પસંદ કરો અને દરેક વિષય માટેની
            ઇન્ટરએક્ટિવ શૈક્ષણિક રમતો દ્વારા
            રમતાં રમતાં શીખવાનું શરૂ કરો.
          </p>

          {/* Small highlights */}

          <div className="mt-5 flex flex-wrap justify-center gap-2">

            <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
              📚 ધોરણ 1–8
            </span>

            <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
              🎮 ઇન્ટરએક્ટિવ રમતો
            </span>

            <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
              ⭐ રમત દ્વારા શીખો
            </span>

          </div>

        </div>

        {/* =================================================
            STANDARDS
        ================================================= */}

        <StandardsGrid />

      </div>
    </section>
  );
}