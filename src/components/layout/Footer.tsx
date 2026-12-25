
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Gamepad2,
  Mail,
} from "lucide-react";

import { Logo } from "@/components/ui";

const learningLinks = [
  {
    label: "Learning Activities",
    href: "/learning",
    icon: BookOpen,
  },
  {
    label: "Educational Games",
    href: "/games",
    icon: Gamepad2,
  },
  {
    label: "Educational Articles",
    href: "/blog",
    icon: BookOpen,
  },
];

const companyLinks = [
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
];

const legalLinks = [
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "Terms & Conditions",
    href: "/terms",
  },
  {
    label: "Disclaimer",
    href: "/disclaimer",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-emerald-200/80 bg-gradient-to-r from-emerald-100 via-teal-50 to-lime-50">

      {/* Top Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-lime-400" />

      <div className="relative mx-auto max-w-7xl px-6 py-14 lg:py-20">

        {/* Main Footer */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">

          {/* Brand */}
          <div className="max-w-md">
            <Logo />

            <p className="mt-5 text-sm leading-8 text-slate-700 sm:text-base">
              નિશાળ એ ધોરણ 1 થી 8ના વિદ્યાર્થીઓ માટે Learning Activities,
              Educational Games અને ઉપયોગી શૈક્ષણિક સામગ્રી માટેનું
              શૈક્ષણિક પ્લેટફોર્મ છે.
            </p>

            {/* Contact */}
            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-5 py-3 text-sm font-bold text-emerald-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-emerald-50 hover:shadow-md"
            >
              <Mail size={17} aria-hidden="true" />

              અમારો સંપર્ક કરો

              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Learning */}
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Learning
            </h2>

            <div className="mt-3 h-1 w-10 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />

            <ul className="mt-6 space-y-4">
              {learningLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-2 text-sm text-slate-700 transition-all duration-200 hover:translate-x-1 hover:text-emerald-700"
                    >
                      <Icon
                        size={17}
                        aria-hidden="true"
                        className="text-slate-500 transition-colors group-hover:text-emerald-600"
                      />

                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Company
            </h2>

            <div className="mt-3 h-1 w-10 rounded-full bg-gradient-to-r from-teal-500 to-emerald-400" />

            <ul className="mt-6 space-y-4">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex text-sm text-slate-700 transition-all duration-200 hover:translate-x-1 hover:text-emerald-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Legal
            </h2>

            <div className="mt-3 h-1 w-10 rounded-full bg-gradient-to-r from-lime-500 to-emerald-400" />

            <ul className="mt-6 space-y-4">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex text-sm text-slate-700 transition-all duration-200 hover:translate-x-1 hover:text-emerald-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 border-t border-emerald-200 pt-7">
          <div className="flex flex-col items-center gap-4 text-center text-sm text-slate-600 md:flex-row md:justify-between md:text-left">
            <p>
              © {new Date().getFullYear()} Nishal. All Rights Reserved.
            </p>

            <p className="font-medium">
              Made with ❤️ for Students, Teachers & Parents
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
