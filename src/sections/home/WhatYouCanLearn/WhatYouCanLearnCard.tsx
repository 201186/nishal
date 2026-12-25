
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface WhatYouCanLearnCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  color: string;
}

const cardStyles: Record<string, string> = {
  blue: "bg-gradient-to-br from-[#EEF5FF] to-[#E4EEFF] border-blue-200 hover:border-blue-300",
  green: "bg-gradient-to-br from-[#ECFBF2] to-[#DDF7E8] border-emerald-200 hover:border-emerald-300",
  orange: "bg-gradient-to-br from-[#FFF5E9] to-[#FFEBD5] border-orange-200 hover:border-orange-300",
  purple: "bg-gradient-to-br from-[#F5EEFF] to-[#EDE3FF] border-purple-200 hover:border-purple-300",
};

const iconColors: Record<string, string> = {
  blue: "from-blue-500 to-sky-400",
  green: "from-green-500 to-emerald-400",
  orange: "from-orange-500 to-amber-400",
  purple: "from-purple-500 to-fuchsia-400",
};

const actionColors: Record<string, string> = {
  blue: "bg-blue-100 text-blue-700 group-hover:bg-blue-600",
  green: "bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600",
  orange: "bg-orange-100 text-orange-700 group-hover:bg-orange-600",
  purple: "bg-purple-100 text-purple-700 group-hover:bg-purple-600",
};

export default function WhatYouCanLearnCard({
  title,
  description,
  href,
  icon: Icon,
  color,
}: WhatYouCanLearnCardProps) {
  const cardStyle = cardStyles[color] ?? cardStyles.blue;
  const gradient = iconColors[color] ?? iconColors.blue;
  const actionStyle = actionColors[color] ?? actionColors.blue;

  return (
    <Link
      href={href}
      className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 sm:rounded-3xl"
    >
      <div
        className={`
          relative flex h-full min-h-[230px] flex-col
          overflow-hidden rounded-2xl border p-5
          shadow-sm transition-[border-color,box-shadow,transform]
          duration-200 group-hover:shadow-md
          sm:min-h-[245px] sm:rounded-3xl sm:p-6
          ${cardStyle}
        `}
      >
        {/* Decorative Circle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/40"
        />

        {/* Icon */}
        <div
          className={`
            relative flex h-12 w-12 items-center justify-center
            rounded-xl bg-gradient-to-br ${gradient}
            text-white shadow-sm sm:h-14 sm:w-14 sm:rounded-2xl
          `}
        >
          <Icon size={26} strokeWidth={2.2} aria-hidden="true" />
        </div>

        {/* Title */}
        <h3 className="relative mt-4 text-lg font-bold leading-snug text-slate-900 sm:mt-5 sm:text-xl">
          {title}
        </h3>

        {/* Description */}
        <p className="relative mt-2 text-sm leading-6 text-slate-600">
          {description}
        </p>

        {/* Action */}
        <div
          className={`
            relative mt-auto inline-flex w-fit items-center gap-2
            rounded-xl px-4 py-2.5 pt-2.5 mt-5
            text-sm font-semibold transition-colors duration-200
            group-hover:text-white ${actionStyle}
          `}
        >
          જુઓ
          <ArrowRight
            size={18}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}
