
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";

import { navigation } from "@/data/navigation";
import { cn } from "@/utils/cn";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close menu after route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close menu with Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative ml-auto lg:hidden">
      {/* Menu Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
          isOpen
            ? "border-blue-200 bg-blue-50 text-blue-600"
            : "border-emerald-200 bg-white/90 text-slate-700 hover:bg-white"
        )}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
      >
        {isOpen ? (
          <X size={22} aria-hidden="true" />
        ) : (
          <Menu size={22} aria-hidden="true" />
        )}
      </button>

      {/* Navigation Panel */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="absolute right-0 top-[calc(100%+10px)] z-50 w-[min(90vw,340px)] overflow-hidden rounded-2xl border border-emerald-100 bg-white p-3 shadow-lg"
        >
          <div className="mb-2 rounded-xl bg-gradient-to-r from-emerald-50 via-teal-50 to-lime-50 px-4 py-3">
            <p className="text-sm font-bold text-slate-800">
              નિશાળમાં આપનું સ્વાગત છે! 🌈
            </p>
            <p className="mt-1 text-xs text-slate-500">
              શીખો, રમો અને આગળ વધો.
            </p>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1"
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
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex min-h-11 items-center justify-between rounded-xl px-4 py-3 text-sm font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-emerald-50 hover:text-blue-600"
                  )}
                >
                  <span>{item.label}</span>

                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className={cn(
                      "transition-transform duration-200 group-hover:translate-x-1",
                      active ? "text-blue-600" : "text-slate-400"
                    )}
                  />
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
}
