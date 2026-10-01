import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const features = [
  "Learning Activities",
  "Educational Games",
  "Study Resources",
];

export default function HeroContent() {
  return (
    <div className="max-w-2xl">
      {/* Badge */}
      <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
        📚 ધોરણ 1 થી 8 માટે શૈક્ષણિક પ્લેટફોર્મ
      </div>

      {/* Heading */}
      <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
        ધોરણ 1 થી 8 માટે
        <br />
        <span className="text-blue-600">
          શીખો, રમો અને આગળ વધો
        </span>
      </h1>

      {/* Description */}
      <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
        નિશાળ પર ધોરણ 1 થી 8ના વિદ્યાર્થીઓ માટે Learning Activities,
        Educational Games અને ઉપયોગી શૈક્ષણિક સામગ્રી મેળવો.
      </p>

      {/* Features */}
      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {features.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 text-slate-700"
          >
            <CheckCircle2
              size={20}
              className="shrink-0 text-green-500"
              aria-hidden="true"
            />

            <span>{item}</span>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
  href="#standards"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          ધોરણ પસંદ કરો
          <ArrowRight size={18} aria-hidden="true" />
        </Link>

        <Link
          href="/learning"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Learning Activities
        </Link>
      </div>
    </div>
  );
}