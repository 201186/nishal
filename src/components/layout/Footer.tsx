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
    <footer className="mt-20 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:py-16">
        {/* Main Footer */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-md">
            <Logo className="text-3xl" />

            <p className="mt-5 leading-7 text-slate-600">
              નિશાળ એ ધોરણ 1 થી 8ના વિદ્યાર્થીઓ માટે Learning Activities,
              Educational Games અને ઉપયોગી શૈક્ષણિક સામગ્રી માટેનું
              શૈક્ષણિક પ્લેટફોર્મ છે.
            </p>

            {/* Contact */}
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
            >
              <Mail size={17} aria-hidden="true" />
              અમારો સંપર્ક કરો
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* Learning */}
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Learning
            </h2>

            <ul className="mt-5 space-y-3">
              {learningLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-2 text-sm text-slate-600 transition-colors hover:text-blue-600"
                    >
                      <Icon
                        size={16}
                        aria-hidden="true"
                        className="text-slate-400 transition-colors group-hover:text-blue-600"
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
            <h2 className="text-base font-bold text-slate-900">
              Company
            </h2>

            <ul className="mt-5 space-y-3">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-600 transition-colors hover:text-blue-600"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Legal
            </h2>

            <ul className="mt-5 space-y-3">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-600 transition-colors hover:text-blue-600"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-slate-200 pt-6">
          <div className="flex flex-col gap-3 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
            <p>
              © {new Date().getFullYear()} Nishal. All Rights Reserved.
            </p>

            <p className="text-center md:text-right">
              Made with ❤️ for Students, Teachers & Parents
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}