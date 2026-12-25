
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface QuickAccessCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  color: string;
}

const cardStyles: Record<string, string> = {
  blue: "bg-gradient-to-br from-sky-50 to-blue-100 border-sky-200 hover:border-sky-300 text-sky-700",
  green: "bg-gradient-to-br from-green-50 to-emerald-100 border-green-200 hover:border-green-300 text-green-700",
  orange: "bg-gradient-to-br from-orange-50 to-amber-100 border-orange-200 hover:border-orange-300 text-orange-700",
  red: "bg-gradient-to-br from-rose-50 to-pink-100 border-rose-200 hover:border-rose-300 text-rose-700",
  purple: "bg-gradient-to-br from-purple-50 to-fuchsia-100 border-purple-200 hover:border-purple-300 text-purple-700",
  yellow: "bg-gradient-to-br from-yellow-50 to-amber-100 border-yellow-200 hover:border-yellow-300 text-yellow-700",
};

const iconColors: Record<string, string> = {
  blue: "from-sky-400 to-blue-500",
  green: "from-green-400 to-emerald-500",
  orange: "from-orange-400 to-amber-500",
  red: "from-rose-400 to-red-500",
  purple: "from-violet-400 to-purple-500",
  yellow: "from-yellow-400 to-orange-400",
};

export default function QuickAccessCard({
  title,
  description,
  href,
  icon: Icon,
  color,
}: QuickAccessCardProps) {
  const cardColor = cardStyles[color] ?? cardStyles.blue;
  const iconColor = iconColors[color] ?? iconColors.blue;

  return (
    <Link
      href={href}
      className={`
        group relative flex h-full min-h-[230px] flex-col
        overflow-hidden rounded-2xl border p-5
        shadow-sm transition-[border-color,box-shadow,transform]
        duration-200 hover:shadow-md
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-blue-500 focus-visible:ring-offset-2
        sm:min-h-[245px] sm:rounded-3xl sm:p-6
        ${cardColor}
      `}
    >
      {/* Icon */}
      <div
        className={`
          relative flex h-12 w-12 items-center justify-center
          rounded-xl bg-gradient-to-br ${iconColor}
          text-white shadow-sm sm:h-14 sm:w-14 sm:rounded-2xl
        `}
      >
        <Icon size={26} strokeWidth={2.2} aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="relative flex flex-1 flex-col">
        <h3 className="mt-4 text-lg font-extrabold leading-snug text-[#172554] sm:mt-5 sm:text-xl">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          {description}
        </p>

        {/* Action */}
        <div className={`mt-auto flex items-center gap-2 pt-5 text-sm font-bold ${cardColor.split(" ").find((c) => c.startsWith("text-")) ?? "text-blue-700"}`}>
          <span>જુઓ</span>

          <ArrowRight
            size={18}
            className="transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
