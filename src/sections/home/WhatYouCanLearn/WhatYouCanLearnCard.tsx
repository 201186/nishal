import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface WhatYouCanLearnCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  color: string;
}

const colorClasses: Record<string, string> = {
  blue: "bg-blue-100 text-blue-600",
  green: "bg-green-100 text-green-600",
  orange: "bg-orange-100 text-orange-600",
  purple: "bg-purple-100 text-purple-600",
};

export default function WhatYouCanLearnCard({
  title,
  description,
  href,
  icon: Icon,
  color,
}: WhatYouCanLearnCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
    >
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
          colorClasses[color] ?? colorClasses.blue
        }`}
      >
        <Icon size={27} aria-hidden="true" />
      </div>

      <h3 className="mt-6 text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        {description}
      </p>

      <div className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-600">
        જુઓ
        <ArrowRight
          size={18}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}