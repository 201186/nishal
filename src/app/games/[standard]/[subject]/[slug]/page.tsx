import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MainLayout } from "@/components/layout";
import { gameData } from "@/data/games";

/* =========================================================
   PAGE PARAMS
========================================================= */

interface PageProps {
  params: Promise<{
    standard: string;
    subject: string;
    slug: string;
  }>;
}

/* =========================================================
   SUBJECT ALIASES
========================================================= */

const subjectAliases: Record<string, string> = {
  // Gujarati
  gujarati: "gujarati",

  // Mathematics
  maths: "mathematics",
  math: "mathematics",
  mathematics: "mathematics",

  // English
  english: "english",

  // Hindi
  hindi: "hindi",

  // Environment
  environment: "environment",
  environmental: "environment",
  "environmental-science": "environment",

  // Science
  science: "science",

  // Social Science
  "social-science": "social-science",
  socialscience: "social-science",
  "social-studies": "social-science",

  // Sanskrit
  sanskrit: "sanskrit",
};

/* =========================================================
   GET GAME DATA
========================================================= */

function getGameData(
  standardParam: string,
  subjectParam: string,
  slug: string
) {
  const standardId = standardParam.startsWith("standard-")
    ? standardParam
    : `standard-${standardParam}`;

  const standardData = gameData.find(
    (item) => item.slug === standardId
  );

  if (!standardData) {
    return null;
  }

  const subjectKey = subjectParam.toLowerCase();

  const subjectId =
    subjectAliases[subjectKey] ?? subjectKey;

  const subjectData = standardData.subjects.find(
    (item) => item.slug === subjectId
  );

  if (!subjectData) {
    return null;
  }

  const game = subjectData.games.find(
    (item) => item.slug === slug
  );

  /*
   * Only active games are publicly accessible.
   * Inactive games should behave like unavailable routes.
   */
  if (!game || !game.isActive) {
    return null;
  }

  return {
    standardData,
    subjectData,
    game,
  };
}

/* =========================================================
   SEO METADATA
========================================================= */

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const {
    standard: standardParam,
    subject: subjectParam,
    slug,
  } = await params;

  const data = getGameData(
    standardParam,
    subjectParam,
    slug
  );

  if (!data) {
    return {};
  }

  const {
    standardData,
    subjectData,
    game,
  } = data;

  const title =
    `${game.title} | ${standardData.title} ${subjectData.title} | નિશાળ`;

  const description =
    `${standardData.title} માટે ${subjectData.title} વિષયની ${game.title} શૈક્ષણિક રમત નિશાળ પર રમો અને શીખો.`;

  const canonicalUrl =
    `/games/${standardData.slug}/${subjectData.slug}/${game.slug}`;

  return {
    title,
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    robots: {
      index: true,
      follow: true,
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
   PAGE
========================================================= */

export default async function GamePage({
  params,
}: PageProps) {
  const {
    standard: standardParam,
    subject: subjectParam,
    slug,
  } = await params;

  const data = getGameData(
    standardParam,
    subjectParam,
    slug
  );

  if (!data) {
    notFound();
  }

  const {
    standardData,
    subjectData,
    game,
  } = data;

  /* =======================================================
     ACTUAL HTML GAME
  ======================================================= */

  const gameUrl =
    `/game-files/${standardData.slug}/${subjectData.slug}/${game.slug}.html`;

  return (
    <MainLayout>
      <main className="min-h-screen bg-slate-50 py-6 sm:py-8 lg:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* =================================================
              BREADCRUMB
          ================================================= */}

          <nav
            aria-label="Breadcrumb"
            className="mb-5 text-sm text-slate-500"
          >
            <div className="flex flex-wrap items-center gap-1.5">

              <Link
                href="/games"
                className="font-medium transition hover:text-blue-600"
              >
                Games
              </Link>

              <span aria-hidden="true">›</span>

              <Link
                href={`/games/${standardData.slug}`}
                className="font-medium transition hover:text-blue-600"
              >
                {standardData.title}
              </Link>

              <span aria-hidden="true">›</span>

              <Link
                href={`/games/${standardData.slug}/${subjectData.slug}`}
                className="font-medium transition hover:text-blue-600"
              >
                {subjectData.title}
              </Link>

              <span aria-hidden="true">›</span>

              <span className="text-slate-700">
                {game.title}
              </span>

            </div>
          </nav>

          {/* =================================================
              GAME HEADER
          ================================================= */}

          <header className="mb-6">

            <div className="mb-3 flex flex-wrap items-center gap-2">

              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                {standardData.title}
              </span>

              <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">
                {subjectData.title}
              </span>

              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                Educational Game
              </span>

            </div>

            <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              {game.title}
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
              {standardData.title} • {subjectData.title}
            </p>

          </header>

          {/* =================================================
              GAME
          ================================================= */}

          <section
            aria-label={`${game.title} રમત`}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >

            <div className="border-b border-slate-200 px-4 py-3 sm:px-5">

              <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                {game.title} રમો
              </h2>

              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                નીચેની interactive activity શરૂ કરો.
              </p>

            </div>

            <iframe
              src={gameUrl}
              title={game.title}
              className="
                block
                h-[85vh]
                min-h-[700px]
                w-full
                border-0
                bg-transparent
                sm:h-[80vh]
                sm:min-h-[760px]
                lg:min-h-[800px]
              "
              scrolling="yes"
              loading="eager"
              allowFullScreen
            />

          </section>

          {/* =================================================
              GAME INFORMATION
          ================================================= */}

          <section className="mt-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

              <h2 className="text-lg font-black text-slate-900 sm:text-xl">
                {game.title} વિશે
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-base">
                આ {standardData.title}ના{" "}
                {subjectData.title} વિષય સાથે જોડાયેલી
                interactive educational game છે. રમત દ્વારા
                વિદ્યાર્થીઓ conceptsની practice કરી શકે છે
                અને રમતાં રમતાં શીખી શકે છે.
              </p>

            </div>
          </section>

          {/* =================================================
              NAVIGATION
          ================================================= */}

          <div className="mt-8 flex flex-wrap gap-3">

            <Link
              href={`/games/${standardData.slug}/${subjectData.slug}`}
              className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-600"
            >
              ← {subjectData.title}ની બધી Games
            </Link>

            <Link
              href={`/games/${standardData.slug}`}
              className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-violet-200 hover:text-violet-600"
            >
              {standardData.title}ના બધા Subjects
            </Link>

            <Link
              href="/games"
              className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-emerald-200 hover:text-emerald-600"
            >
              🎮 બધા Games
            </Link>

          </div>

        </div>
      </main>
    </MainLayout>
  );
}