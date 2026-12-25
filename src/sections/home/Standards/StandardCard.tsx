
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface StandardCardProps {
  id: number;
  title: string;
  description: string;
  color: string;
}

const cardStyles: Record<
  string,
  { background: string; border: string; number: string; text: string }
> = {
  blue: {
    background: "bg-gradient-to-br from-sky-50 to-blue-100",
    border: "hover:border-blue-300",
    number: "from-blue-500 to-sky-400",
    text: "text-blue-700",
  },
  purple: {
    background: "bg-gradient-to-br from-purple-50 to-fuchsia-100",
    border: "hover:border-purple-300",
    number: "from-purple-500 to-fuchsia-400",
    text: "text-purple-700",
  },
  orange: {
    background: "bg-gradient-to-br from-orange-50 to-amber-100",
    border: "hover:border-orange-300",
    number: "from-orange-500 to-amber-400",
    text: "text-orange-700",
  },
  red: {
    background: "bg-gradient-to-br from-rose-50 to-pink-100",
    border: "hover:border-red-300",
    number: "from-red-500 to-rose-400",
    text: "text-rose-700",
  },
  yellow: {
    background: "bg-gradient-to-br from-yellow-50 to-amber-100",
    border: "hover:border-yellow-300",
    number: "from-yellow-400 to-orange-400",
    text: "text-amber-700",
  },
  indigo: {
    background: "bg-gradient-to-br from-indigo-50 to-blue-100",
    border: "hover:border-indigo-300",
    number: "from-indigo-500 to-blue-400",
    text: "text-indigo-700",
  },
  green: {
    background: "bg-gradient-to-br from-green-50 to-emerald-100",
    border: "hover:border-green-300",
    number: "from-green-500 to-emerald-400",
    text: "text-green-700",
  },
  cyan: {
    background: "bg-gradient-to-br from-cyan-50 to-sky-100",
    border: "hover:border-cyan-300",
    number: "from-cyan-500 to-sky-400",
    text: "text-cyan-700",
  },
};

export default function StandardCard({
  id,
  title,
  description,
  color,
}: StandardCardProps) {
  const style = cardStyles[color] ?? cardStyles.blue;

  return (
    <Link
      href={`/standard/${id}`}
      className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
    >
      <article
        className={`relative flex h-full min-h-[220px] flex-col overflow-hidden rounded-2xl border border-white/80 ${style.background} p-4 shadow-sm transition-[border-color,box-shadow,transform] duration-200 sm:min-h-[235px] sm:rounded-3xl sm:p-5 lg:p-6 ${style.border} hover:shadow-md`}
      >
        {/* Standard Number */}
        <div
          className={`relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${style.number} shadow-sm sm:h-14 sm:w-14 sm:rounded-2xl`}
        >
          <span className="text-2xl font-extrabold text-white sm:text-3xl">
            {id}
          </span>
        </div>

        {/* Title */}
        <h3 className="relative mt-4 text-lg font-bold text-slate-900 sm:mt-5 sm:text-xl">
          {title}
        </h3>

        {/* Description */}
        <p className="relative mt-2 text-sm leading-6 text-slate-600">
          {description}
        </p>

        {/* Action */}
        <div
          className={`relative mt-auto inline-flex w-fit items-center gap-2 rounded-xl bg-white/90 px-3.5 py-2.5 text-sm font-bold shadow-sm transition-colors duration-200 sm:px-4 ${style.text} group-hover:bg-white`}
        >
          સામગ્રી જુઓ

          <ArrowRight
            size={17}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </div>
      </article>
    </Link>
  );
}
