import Link from "next/link";
import { BookOpen, GraduationCap } from "lucide-react";
import { cn } from "@/utils/cn";

interface LogoProps {
  className?: string;
}

export default function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="નિશાળ - હોમ"
      className={cn(
        "group inline-flex items-center gap-2.5",
        className
      )}
    >
      {/* Education Symbol */}
      <span
        className="
          relative flex h-11 w-11 items-center justify-center
          overflow-hidden rounded-2xl
          bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600
          text-white
          shadow-[0_6px_18px_rgba(37,99,235,0.25)]
          transition-all duration-300
          group-hover:-translate-y-0.5
          group-hover:scale-105
          group-hover:shadow-[0_8px_24px_rgba(37,99,235,0.35)]
        "
      >
        {/* Soft shine */}
        <span
          aria-hidden="true"
          className="
            absolute -right-3 -top-3
            h-8 w-8 rounded-full
            bg-white/20 blur-md
          "
        />

        {/* Graduation Cap */}
        <GraduationCap
          size={25}
          strokeWidth={2.2}
          className="relative z-10"
          aria-hidden="true"
        />

        {/* Small Book Accent */}
        <BookOpen
          size={11}
          strokeWidth={2.5}
          className="
            absolute bottom-[6px] right-[5px]
            z-20 rounded-sm
            bg-indigo-600
            text-white
          "
          aria-hidden="true"
        />
      </span>

      {/* Brand */}
      <span
        className="
          text-gradient
          text-3xl font-black tracking-tight
          transition-transform duration-300
          group-hover:scale-[1.02]
          sm:text-4xl
        "
      >
        નિશાળ
      </span>
    </Link>
  );
}