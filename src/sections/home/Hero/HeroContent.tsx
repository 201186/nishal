
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const features = [
  {
    label: "Learning Activities",
    color: "border-sky-200 bg-sky-50 text-sky-700",
  },
  {
    label: "Educational Games",
    color: "border-purple-200 bg-purple-50 text-purple-700",
  },
  {
    label: "Study Resources",
    color: "border-green-200 bg-green-50 text-green-700",
  },
];

export default function HeroContent() {
  return (
    <div className="relative z-10 mx-auto w-full max-w-2xl lg:mx-0">

      {/* Badge */}
      <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-2 text-xs font-bold text-orange-700 sm:px-4 sm:text-sm">
        <Sparkles
          size={16}
          className="shrink-0 text-orange-500"
          aria-hidden="true"
        />
        <span>
          ધોરણ 1 થી 8 માટે મજેદાર શીખવાનું પ્લેટફોર્મ
        </span>
      </div>

      {/* Heading */}
      <h1 className="mt-5 text-[30px] font-black leading-[1.4] tracking-tight text-[#172554] sm:mt-6 sm:text-4xl sm:leading-[1.35] md:text-5xl lg:text-[52px] 2xl:text-[60px]">

        શીખવાની સફર

        <br />

        <span className="text-gradient">
          હવે બનશે મજેદાર!
        </span>

        <br />

        <span className="text-[#172554]">
          શીખો, રમો અને આગળ વધો.
        </span>

      </h1>

      {/* Description */}
      <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:mt-5 sm:text-base sm:leading-8 lg:text-lg">

        નિશાળ પર ધોરણ 1 થી 8ના વિદ્યાર્થીઓ માટે
        રસપ્રદ Learning Activities, Educational Games
        અને ઉપયોગી શૈક્ષણિક સામગ્રી એક જ જગ્યાએ મેળવો.

      </p>

      {/* Features */}
      <div className="mt-6 flex flex-wrap gap-2 sm:mt-7 sm:gap-3">

        {features.map((item) => (
          <div
            key={item.label}
            className={`inline-flex min-h-9 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold sm:text-sm ${item.color}`}
          >
            <CheckCircle2
              size={16}
              className="shrink-0"
              aria-hidden="true"
            />

            {item.label}
          </div>
        ))}

      </div>

      {/* Buttons */}
      <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">

        <Link
          href="#standards"
          className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3 text-sm font-bold text-white shadow-sm shadow-blue-200 transition-colors hover:from-blue-700 hover:to-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4 sm:min-h-13 sm:px-7 sm:text-base"
        >
          ધોરણ પસંદ કરો

          <ArrowRight
            size={19}
            className="transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>

        <Link
          href="/learning"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-purple-200 bg-white px-6 py-3 text-sm font-bold text-purple-700 transition-colors hover:bg-purple-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-4 sm:min-h-13 sm:px-7 sm:text-base"
        >
          <Sparkles size={18} aria-hidden="true" />
          Learning Activities
        </Link>

      </div>

      {/* Bottom Note */}
      <p className="mt-5 text-xs font-medium leading-6 text-slate-500 sm:text-sm">
        🌈 જ્ઞાન, રમત અને સર્જનાત્મકતાની દુનિયામાં આપનું સ્વાગત છે!
      </p>

    </div>
  );
}
