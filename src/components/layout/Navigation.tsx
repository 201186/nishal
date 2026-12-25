
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigation } from "@/data/navigation";
import { cn } from "@/utils/cn";

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex xl:gap-2 2xl:gap-3"
    >
      {navigation.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group relative whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 xl:px-3 xl:text-[13px] 2xl:px-4 2xl:py-2.5 2xl:text-sm",
              active
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-white/70 hover:text-blue-600"
            )}
          >
            {item.label}

            <span
              aria-hidden="true"
              className={cn(
                "absolute bottom-1 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-gradient-to-r from-sky-500 to-purple-500 transition-all duration-200",
                active
                  ? "w-[calc(100%-20px)]"
                  : "w-0 group-hover:w-[calc(100%-20px)]"
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
}
