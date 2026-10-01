import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface StandardCardProps {
  id: number;
  title: string;
  description: string;
  color: string;
}

const colorClasses: Record<string, string> = {
  blue: "from-blue-500 to-sky-500",
  purple: "from-purple-500 to-fuchsia-500",
  orange: "from-orange-500 to-amber-500",
  red: "from-red-500 to-rose-500",
  yellow: "from-yellow-400 to-orange-400",
  indigo: "from-indigo-500 to-blue-500",
  green: "from-green-500 to-emerald-500",
  cyan: "from-cyan-500 to-sky-500",
};

export default function StandardCard({
  id,
  title,
  description,
  color,
}: StandardCardProps) {
  return (
    <Link
      href={`/standard/${id}`}
      className="group block rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
    >
      <div className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-blue-300 group-hover:shadow-xl">
        {/* Standard Number */}
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br transition-transform duration-300 group-hover:scale-105 ${
            colorClasses[color] ?? colorClasses.blue
          }`}
        >
          <span className="text-3xl font-extrabold text-white">
            {id}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-6 text-xl font-bold text-slate-900">
          {title}
        </h3>

        {/* Description */}
        <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
          {description}
        </p>

        {/* Action */}
        <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-3 font-semibold text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
          સામગ્રી જુઓ

          <ArrowRight
            size={18}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}