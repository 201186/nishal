
import Link from "next/link";
import HeroStats from "./HeroStats";

export default function HeroContent() {
  return (
    <div className="relative w-full max-w-xl xl:max-w-2xl">

      {/* Badge */}
      <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/90 px-4 py-2 text-xs font-bold text-orange-700 shadow-sm sm:text-sm">
        <span className="text-base">🎮</span>
        રમત દ્વારા શીખો
      </div>

      {/* Heading */}
      <h1 className="mt-5 text-3xl font-extrabold leading-[1.2] tracking-tight text-slate-900 sm:mt-6 sm:text-4xl lg:text-5xl xl:text-6xl">
        શૈક્ષણિક રમતો
        <span className="mt-2 block bg-gradient-to-r from-purple-600 via-fuchsia-500 to-orange-500 bg-clip-text text-transparent">
          ધોરણ 1 થી 8 માટે
        </span>
      </h1>

      {/* Description */}
      <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:mt-5 sm:text-base sm:leading-8 lg:text-lg">
        ગુજરાતી, ગણિત, અંગ્રેજી, વિજ્ઞાન અને અન્ય વિષયોની
        ઇન્ટરએક્ટિવ શૈક્ષણિક રમતો દ્વારા બાળકોને સરળ,
        રસપ્રદ અને આનંદદાયક રીતે શીખવામાં મદદ કરો.
      </p>

      {/* Highlights */}
      <div className="mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
        <span className="rounded-full border border-purple-100 bg-white/90 px-3 py-2 text-xs font-semibold text-purple-700 shadow-sm sm:px-4">
          📚 ધોરણ 1–8
        </span>

        <span className="rounded-full border border-fuchsia-100 bg-white/90 px-3 py-2 text-xs font-semibold text-fuchsia-700 shadow-sm sm:px-4">
          🎯 ઇન્ટરએક્ટિવ
        </span>

        <span className="rounded-full border border-orange-100 bg-white/90 px-3 py-2 text-xs font-semibold text-orange-700 shadow-sm sm:px-4">
          ⭐ રમત દ્વારા શીખો
        </span>
      </div>

      {/* CTA */}
      <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-8">
        <Link
          href="#standards"
          className="group inline-flex min-h-11 items-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-purple-200/50 transition-all duration-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 sm:px-6 sm:text-base"
        >
          રમતો જુઓ

          <span className="transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </Link>

        <span className="text-xs font-semibold text-slate-500 sm:text-sm">
          રમો • શીખો • પ્રેક્ટિસ કરો
        </span>
      </div>

      {/* Stats */}
      <div className="mt-7 sm:mt-9">
        <HeroStats />
      </div>

    </div>
  );
}
