import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ChevronLeft,
  Gamepad2,
  Play,
  Sparkles,
} from "lucide-react";

import { MainLayout } from "@/components/layout";
import { gameData } from "@/data/games/game-data";

interface PageProps {
  params: Promise<{
    standard: string;
  }>;
}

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

  const totalGames = activeSubjects.reduce(
    (total, subject) =>
      total +
      subject.games.filter((game) => game.isActive).length,
    0
  );

  return (
    <MainLayout>
      <main className="min-h-screen bg-slate-50">

        {/* =================================================
            HERO
        ================================================= */}
<section className="relative overflow-hidden">
  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500" />

          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl"
          />

         <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">

            {/* Breadcrumb */}

            <Link
              href="/games"
              className="mb-8 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur transition-colors hover:bg-white/20 hover:text-white"
            >
              <ChevronLeft
                size={16}
                aria-hidden="true"
              />

              રમતો પર પાછા જાઓ
            </Link>

            <div className="max-w-3xl">

              {/* Badge */}

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">

                <Sparkles
                  size={16}
                  aria-hidden="true"
                />

                શૈક્ષણિક રમતો

              </div>

              {/* Heading */}

              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                {standardData.title}
              </h1>

              {/* Description */}

              <p className="mt-5 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
                {standardData.title} માટેની ઇન્ટરએક્ટિવ
                શૈક્ષણિક રમતો દ્વારા રમો, પ્રેક્ટિસ કરો
                અને શીખો.
              </p>

              {/* Stats */}

              <div className="mt-8 flex flex-wrap gap-3">

                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur">

                  <Gamepad2
                    size={18}
                    aria-hidden="true"
                  />

                  {totalGames}{" "}
                  {totalGames === 1 ? "રમત" : "રમતો"}

                </div>

                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur">

                  <Sparkles
                    size={18}
                    aria-hidden="true"
                  />

                  શીખો અને પ્રેક્ટિસ કરો

                </div>

              </div>

            </div>
          </div>
        </section>

        {/* =================================================
            SUBJECTS
        ================================================= */}

        <section className="py-16 lg:py-20">

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

            <div className="mb-10">

              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                વિષય પસંદ કરો
              </p>

              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                રમો અને શીખો
              </h2>

              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
                આ ધોરણ માટે ઉપલબ્ધ શૈક્ષણિક રમતો
                જોવા માટે વિષય પસંદ કરો.
              </p>

            </div>

            {activeSubjects.length > 0 ? (

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {activeSubjects.map((subject) => {

                  const activeGames = subject.games.filter(
                    (game) => game.isActive
                  );

                  return (
                    <Link
                      key={subject.slug}
                      href={`/games/${standardData.slug}/${subject.slug}`}
                      className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                    >

                      {/* Decorative Background */}

                      <div
                        aria-hidden="true"
                        className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-50 transition-transform duration-300 group-hover:scale-125"
                      />

                      <div className="relative">

                        <div className="flex items-start justify-between gap-4">

                          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">

                            <Gamepad2
                              size={26}
                              strokeWidth={2}
                              aria-hidden="true"
                            />

                          </div>

                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                            {activeGames.length}{" "}
                            {activeGames.length === 1
                              ? "રમત"
                              : "રમતો"}
                          </span>

                        </div>

                        <h3 className="mt-6 text-xl font-black text-slate-900 transition-colors group-hover:text-blue-600">
                          {subject.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {subject.title} માટેની
                          ઇન્ટરએક્ટિવ રમતો અને પ્રવૃત્તિઓ
                          જુઓ.
                        </p>

                        <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-600">

                          <span>રમતો જુઓ</span>

                          <Play
                            size={15}
                            fill="currentColor"
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />

                        </div>

                      </div>
                    </Link>
                  );
                })}

              </div>

            ) : (

              <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">

                  <Gamepad2
                    size={30}
                    aria-hidden="true"
                  />

                </div>

                <h3 className="mt-5 text-xl font-black text-slate-900">
                  રમતો ટૂંક સમયમાં ઉપલબ્ધ થશે
                </h3>

                <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">
                  આ ધોરણ માટેની શૈક્ષણિક રમતો
                  તૈયાર કરવામાં આવી રહી છે.
                  કૃપા કરીને થોડા સમય પછી ફરી મુલાકાત લો.
                </p>

                <Link
                  href="/games"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700"
                >

                  <ChevronLeft
                    size={16}
                    aria-hidden="true"
                  />

                  રમતો પર પાછા જાઓ

                </Link>

              </div>

            )}

          </div>
        </section>

        {/* =================================================
            BOTTOM INFO
        ================================================= */}

        <section className="pb-16 lg:pb-20">

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

            <div className="rounded-3xl border border-blue-100 bg-blue-50/70 p-6 sm:p-8">

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                <div>

                  <h2 className="text-xl font-black text-slate-900">
                    રમતો દ્વારા શીખો
                  </h2>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                    ઇન્ટરએક્ટિવ શૈક્ષણિક રમતો વિદ્યાર્થીઓને
                    વિવિધ conceptsની પ્રેક્ટિસ સરળ અને
                    રસપ્રદ રીતે કરવામાં મદદ કરી શકે છે.
                  </p>

                </div>

                <Link
                  href="/learning"
                  className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-600 shadow-sm ring-1 ring-blue-100 transition-all hover:-translate-y-0.5 hover:shadow-md"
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