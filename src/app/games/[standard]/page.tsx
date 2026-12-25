
import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ChevronLeft,
  Gamepad2,
  Play,
  BookOpen,
  Calculator,
  Languages,
  FlaskConical,
  Leaf,
  Globe,
  ScrollText,
} from "lucide-react";

import { MainLayout } from "@/components/layout";
import { gameData } from "@/data/games/game-data";

interface PageProps {
  params: Promise<{
    standard: string;
  }>;
}

/* =========================================================
   SUBJECT ICONS
========================================================= */

const subjectIcons: Record<string, typeof Gamepad2> = {
  gujarati: BookOpen,
  mathematics: Calculator,
  english: Languages,
  hindi: Languages,
  environment: Leaf,
  science: FlaskConical,
  "social-science": Globe,
  sanskrit: ScrollText,
};

/* =========================================================
   SEO METADATA
========================================================= */

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { standard: standardParam } = await params;

  const standardId = standardParam.startsWith("standard-")
    ? standardParam
    : `standard-${standardParam}`;

  const standardData = gameData.find(
    (item) => item.slug === standardId
  );

  if (!standardData) {
    return {};
  }

  const title = `${standardData.title} માટેની શૈક્ષણિક રમતો | નિશાળ`;

  const description = `${standardData.title} માટેની ઇન્ટરએક્ટિવ શૈક્ષણિક રમતો દ્વારા રમો, પ્રેક્ટિસ કરો અને શીખો.`;

  const canonicalUrl = `/games/${standardData.slug}`;

  return {
    title,
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Nishal",
      type: "website",
    },

    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

/* =========================================================
   SUBJECT COLOR SYSTEM
========================================================= */

const subjectStyles: Record<
  string,
  {
    card: string;
    icon: string;
    badge: string;
    text: string;
  }
> = {
  gujarati: {
    card: "bg-gradient-to-br from-[#FFF0F3] to-[#FFE8EE] border-rose-200 hover:border-rose-300",
    icon: "bg-rose-100 text-rose-700 group-hover:bg-rose-600",
    badge: "bg-rose-100 text-rose-700",
    text: "text-rose-700 group-hover:text-rose-800",
  },
  mathematics: {
    card: "bg-gradient-to-br from-[#EEF5FF] to-[#E5EEFF] border-blue-200 hover:border-blue-300",
    icon: "bg-blue-100 text-blue-700 group-hover:bg-blue-600",
    badge: "bg-blue-100 text-blue-700",
    text: "text-blue-700 group-hover:text-blue-800",
  },
  english: {
    card: "bg-gradient-to-br from-[#F5EEFF] to-[#EDE3FF] border-purple-200 hover:border-purple-300",
    icon: "bg-purple-100 text-purple-700 group-hover:bg-purple-600",
    badge: "bg-purple-100 text-purple-700",
    text: "text-purple-700 group-hover:text-purple-800",
  },
  hindi: {
    card: "bg-gradient-to-br from-[#FFF5E9] to-[#FFEBD5] border-orange-200 hover:border-orange-300",
    icon: "bg-orange-100 text-orange-700 group-hover:bg-orange-600",
    badge: "bg-orange-100 text-orange-700",
    text: "text-orange-700 group-hover:text-orange-800",
  },
  environment: {
    card: "bg-gradient-to-br from-[#ECFBF2] to-[#DDF7E8] border-emerald-200 hover:border-emerald-300",
    icon: "bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600",
    badge: "bg-emerald-100 text-emerald-700",
    text: "text-emerald-700 group-hover:text-emerald-800",
  },
  science: {
    card: "bg-gradient-to-br from-[#EAF9FC] to-[#DDF3F7] border-cyan-200 hover:border-cyan-300",
    icon: "bg-cyan-100 text-cyan-700 group-hover:bg-cyan-600",
    badge: "bg-cyan-100 text-cyan-700",
    text: "text-cyan-700 group-hover:text-cyan-800",
  },
  "social-science": {
    card: "bg-gradient-to-br from-[#FFF7E9] to-[#FFEED5] border-amber-200 hover:border-amber-300",
    icon: "bg-amber-100 text-amber-700 group-hover:bg-amber-600",
    badge: "bg-amber-100 text-amber-700",
    text: "text-amber-700 group-hover:text-amber-800",
  },
  sanskrit: {
    card: "bg-gradient-to-br from-[#EEF0FF] to-[#E3E7FF] border-indigo-200 hover:border-indigo-300",
    icon: "bg-indigo-100 text-indigo-700 group-hover:bg-indigo-600",
    badge: "bg-indigo-100 text-indigo-700",
    text: "text-indigo-700 group-hover:text-indigo-800",
  },
};

/* =========================================================
   STANDARD GAMES PAGE
========================================================= */

export default async function GamesStandardPage({
  params,
}: PageProps) {
  const { standard: standardParam } = await params;

  const standardId = standardParam.startsWith("standard-")
    ? standardParam
    : `standard-${standardParam}`;

  const standardData = gameData.find(
    (item) => item.slug === standardId
  );

  if (!standardData) {
    notFound();
  }

  const activeSubjects = standardData.subjects.filter(
    (subject) =>
      subject.games.some((game) => game.isActive)
  );

  return (
    <MainLayout>
      <main className="min-h-screen bg-[#FFF9F5]">

        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#F0E9FF] via-[#F8F3FF] to-[#FFF1E9]">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">

            <Link
              href="/games"
              className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-4 py-2 text-sm font-bold text-purple-700 shadow-sm transition-colors hover:border-purple-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
            >
              <ChevronLeft size={16} aria-hidden="true" />
              રમતો પર પાછા જાઓ
            </Link>

            <div className="mt-4 max-w-3xl">
              <span className="inline-flex rounded-full border border-purple-100 bg-white/80 px-3 py-1.5 text-xs font-bold text-purple-700">
                🎓 રમત દ્વારા શીખો
              </span>

              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                {standardData.title}
              </h1>
            </div>

          </div>
        </section>

        {/* SUBJECTS */}
        <section className="relative bg-gradient-to-b from-[#ECFBF2] via-[#F5FBF5] to-[#FFF9F0] py-12 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

            {/* Section Header */}
            <div className="mb-8 sm:mb-10">
              <span className="inline-flex rounded-full border border-emerald-200 bg-white/90 px-4 py-2 text-xs font-bold text-emerald-700 shadow-sm sm:text-sm">
                વિષય પસંદ કરો
              </span>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                રમો અને{" "}
                <span className="bg-gradient-to-r from-emerald-600 to-purple-600 bg-clip-text text-transparent">
                  શીખો
                </span>
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                આ ધોરણ માટે ઉપલબ્ધ શૈક્ષણિક રમતો જોવા માટે વિષય પસંદ કરો.
              </p>
            </div>

            {activeSubjects.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">

                {activeSubjects.map((subject) => {
                  const activeGames = subject.games.filter(
                    (game) => game.isActive
                  );

                  const SubjectIcon =
                    subjectIcons[subject.slug] ?? Gamepad2;

                  const ui = subjectStyles[subject.slug] ?? {
                    card: "bg-gradient-to-br from-slate-50 to-white border-slate-200 hover:border-slate-300",
                    icon: "bg-slate-100 text-slate-700 group-hover:bg-slate-600",
                    badge: "bg-slate-100 text-slate-700",
                    text: "text-slate-700 group-hover:text-slate-800",
                  };

                  return (
                    <Link
                      key={subject.slug}
                      href={`/games/${standardData.slug}/${subject.slug}`}
                      className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 sm:rounded-3xl"
                    >
                      <article
                        className={`
                          flex h-full min-h-[210px] flex-col
                          rounded-2xl border p-5 shadow-sm
                          transition-[border-color,box-shadow]
                          duration-200 group-hover:shadow-md
                          sm:rounded-3xl sm:p-6
                          ${ui.card}
                        `}
                      >
                        {/* Subject Icon */}
                        <div className="flex items-start justify-between gap-4">
                          <div
                            className={`
                              flex h-12 w-12 items-center justify-center
                              rounded-xl transition-colors duration-200
                              sm:h-14 sm:w-14 sm:rounded-2xl
                              ${ui.icon}
                            `}
                          >
                            <SubjectIcon
                              size={26}
                              strokeWidth={2}
                              aria-hidden="true"
                              className="group-hover:text-white"
                            />
                          </div>

                          {/* Game Count */}
                          <span
                            className={`rounded-full px-3 py-1.5 text-xs font-bold ${ui.badge}`}
                          >
                            {activeGames.length}{" "}
                            {activeGames.length === 1 ? "રમત" : "રમતો"}
                          </span>
                        </div>

                        {/* Subject Title */}
                        <h3
                          className={`mt-5 text-xl font-extrabold text-slate-900 transition-colors duration-200 ${ui.text}`}
                        >
                          {subject.title}
                        </h3>

                        {/* Description */}
                        <p className="mt-2 text-sm leading-7 text-slate-600">
                          {subject.title} માટેની ઇન્ટરએક્ટિવ રમતો અને પ્રવૃત્તિઓ જુઓ.
                        </p>

                        {/* Action */}
                        <div
                          className={`mt-auto inline-flex items-center gap-2 pt-5 text-sm font-extrabold ${ui.text}`}
                        >
                          <span>રમતો જુઓ</span>

                          <Play
                            size={15}
                            fill="currentColor"
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover:translate-x-1"
                          />
                        </div>
                      </article>
                    </Link>
                  );
                })}

              </div>
            ) : (

              /* Empty State */
              <div className="rounded-3xl border border-purple-100 bg-white/90 px-6 py-12 text-center shadow-sm sm:py-16">

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 sm:h-16 sm:w-16">
                  <Gamepad2 size={30} aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-slate-900 sm:text-xl">
                  રમતો ટૂંક સમયમાં ઉપલબ્ધ થશે
                </h3>

                <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-slate-600">
                  આ ધોરણ માટેની શૈક્ષણિક રમતો તૈયાર કરવામાં આવી રહી છે.
                  કૃપા કરીને થોડા સમય પછી ફરી મુલાકાત લો.
                </p>

                <Link
                  href="/games"
                  className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-purple-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  રમતો પર પાછા જાઓ
                </Link>

              </div>
            )}

          </div>
        </section>

        {/* BOTTOM INFO */}
        <section className="bg-[#FFF9F0] px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
          <div className="mx-auto max-w-7xl">

            <div className="rounded-3xl border border-emerald-100 bg-gradient-to-r from-[#ECFBF2] to-[#F5F0FF] p-5 shadow-sm sm:p-8">

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                    રમતો દ્વારા શીખો
                  </h2>

                  <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
                    ઇન્ટરએક્ટિવ શૈક્ષણિક રમતો વિદ્યાર્થીઓને
                    વિવિધ conceptsની પ્રેક્ટિસ સરળ અને
                    રસપ્રદ રીતે કરવામાં મદદ કરી શકે છે.
                  </p>
                </div>

                <Link
                  href="/learning"
                  className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:from-emerald-700 hover:to-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                >
                  શૈક્ષણિક પ્રવૃત્તિઓ જુઓ
                </Link>

              </div>
            </div>

          </div>
        </section>

      </main>
    </MainLayout>
  );
}
