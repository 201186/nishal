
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
  gujarati: "gujarati",

  maths: "mathematics",
  math: "mathematics",
  mathematics: "mathematics",

  english: "english",
  hindi: "hindi",

  environment: "environment",
  environmental: "environment",
  "environmental-science": "environment",

  science: "science",

  "social-science": "social-science",
  socialscience: "social-science",
  "social-studies": "social-science",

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

  // Only active games are publicly accessible.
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
   GAME PAGE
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
      <main className="min-h-screen bg-[#FFF9F5] py-6 sm:py-8 lg:py-10">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* =================================================
              BREADCRUMB
          ================================================= */}

          <nav
            aria-label="Breadcrumb"
            className="mb-5 text-xs text-slate-500 sm:text-sm"
          >
            <div className="flex flex-wrap items-center gap-1.5">

              <Link
                href="/games"
                className="font-semibold transition-colors hover:text-purple-700 focus-visible:outline-none focus-visible:underline"
              >
                Games
              </Link>

              <span aria-hidden="true">›</span>

              <Link
                href={`/games/${standardData.slug}`}
                className="font-semibold transition-colors hover:text-purple-700 focus-visible:outline-none focus-visible:underline"
              >
                {standardData.title}
              </Link>

              <span aria-hidden="true">›</span>

              <Link
                href={`/games/${standardData.slug}/${subjectData.slug}`}
                className="font-semibold transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:underline"
              >
                {subjectData.title}
              </Link>

              <span aria-hidden="true">›</span>

              <span
                aria-current="page"
                className="font-semibold text-slate-800"
              >
                {game.title}
              </span>

            </div>
          </nav>

          {/* =================================================
              GAME HEADER
          ================================================= */}

          <header className="mb-6">

            {/* Badges */}

            <div className="mb-3 flex flex-wrap items-center gap-2">

              <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-700">
                {standardData.title}
              </span>

              <span className="rounded-full border border-purple-200 bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-700">
                {subjectData.title}
              </span>

              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                🎮 Educational Game
              </span>

            </div>

            {/* Heading */}

            <h1 className="text-2xl font-black leading-snug tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              {game.title}
            </h1>

            {/* Description */}

            <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-base">
              {standardData.title} • {subjectData.title}
            </p>

          </header>

          {/* =================================================
              GAME PLAYER
          ================================================= */}

          <section
            aria-label={`${game.title} રમત`}
            className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm sm:rounded-3xl"
          >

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
              style={{
                touchAction: "pan-x pan-y pinch-zoom",
              }}
              scrolling="yes"
              loading="eager"
              allowFullScreen
            />

          </section>

          {/* =================================================
              GAME INFORMATION
          ================================================= */}

          <section className="mt-7 sm:mt-8">

            <div className="relative overflow-hidden rounded-2xl border border-orange-100 bg-gradient-to-br from-[#FFF8ED] via-white to-[#F5F0FF] p-5 shadow-sm sm:rounded-3xl sm:p-6">

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-purple-100/40"
              />

              <div className="relative">

                <span className="inline-flex rounded-full bg-orange-100 px-3 py-1.5 text-xs font-bold text-orange-700">
                  રમત વિશે
                </span>

                <h2 className="mt-3 text-lg font-black text-slate-900 sm:text-xl">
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
            </div>

          </section>

          {/* =================================================
              NAVIGATION
          ================================================= */}

          <nav
            aria-label="Game navigation"
            className="mt-7 flex flex-wrap gap-3 sm:mt-8"
          >

            <Link
              href={`/games/${standardData.slug}/${subjectData.slug}`}
              className="inline-flex min-h-11 items-center rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm font-bold text-rose-700 shadow-sm transition-colors hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
            >
              ← {subjectData.title}ની બધી Games
            </Link>

            <Link
              href={`/games/${standardData.slug}`}
              className="inline-flex min-h-11 items-center rounded-xl border border-purple-200 bg-white px-4 py-2.5 text-sm font-bold text-purple-700 shadow-sm transition-colors hover:bg-purple-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
            >
              {standardData.title}ના બધા Subjects
            </Link>

            <Link
              href="/games"
              className="inline-flex min-h-11 items-center rounded-xl border border-emerald-200 bg-white px-4 py-2.5 text-sm font-bold text-emerald-700 shadow-sm transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              🎮 બધા Games
            </Link>

          </nav>

        </div>
      </main>
    </MainLayout>
  );
}
