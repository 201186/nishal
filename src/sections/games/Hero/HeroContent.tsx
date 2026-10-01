import Link from "next/link";

import HeroStats from "./HeroStats";

export default function HeroContent() {
  return (
    <div className="relative max-w-xl xl:max-w-2xl">

      {/* Badge */}

      <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold text-blue-700 shadow-sm backdrop-blur sm:text-sm">
        <span className="text-base">🎮</span>
        રમત દ્વારા શીખો
      </div>

      {/* Heading */}

      <h1 className="mt-5 text-3xl font-black leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl xl:text-6xl">
        શૈક્ષણિક રમતો

        <span className="mt-1 block bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
          ધોરણ 1 થી 8 માટે
        </span>
      </h1>

      {/* Description */}

      <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
        ગુજરાતી, ગણિત, અંગ્રેજી, વિજ્ઞાન અને અન્ય વિષયોની
        ઇન્ટરએક્ટિવ શૈક્ષણિક રમતો દ્વારા બાળકોને સરળ,
        રસપ્રદ અને આનંદદાયક રીતે શીખવામાં મદદ કરો.
      </p>

      {/* Highlights */}

      <div className="mt-5 flex flex-wrap gap-2">

        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
          📚 ધોરણ 1–8
        </span>

        <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
          🎯 ઇન્ટરએક્ટિવ
        </span>

        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
          ⭐ રમત દ્વારા શીખો
        </span>

      </div>

      {/* CTA */}

      <div className="mt-7 flex flex-wrap items-center gap-3">

        <Link
          href="#standards"
          className="
            group
            inline-flex
            items-center
            gap-2
            rounded-xl
            bg-blue-600
            px-5
            py-3
            text-sm
            font-bold
            text-white
            shadow-md
            shadow-blue-200
            transition-all
            duration-300
            hover:-translate-y-0.5
            hover:bg-blue-700
            hover:shadow-lg
            sm:px-6
            sm:text-base
          "
        >
          રમતો જુઓ

          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>

        <span className="text-xs font-medium text-slate-500 sm:text-sm">
          રમો • શીખો • પ્રેક્ટિસ કરો
        </span>

      </div>

      {/* Stats */}

      <div className="mt-8">
        <HeroStats />
      </div>

    </div>
  );
}