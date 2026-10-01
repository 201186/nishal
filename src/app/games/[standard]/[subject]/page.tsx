import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MainLayout } from "@/components/layout";
import { gameData } from "@/data/games/game-data";
import { gameContent } from "@/sections/games/content";

interface PageProps {
  params: Promise<{
    standard: string;
    subject: string;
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
   SUBJECT UI
========================================================= */

const subjectStyles: Record<
  string,
  {
    card: string;
    iconBg: string;
    border: string;
    text: string;
    badge: string;
  }
> = {
  gujarati: {
    card: "bg-rose-50",
    iconBg: "bg-rose-100",
    border: "hover:border-rose-300",
    text: "text-rose-600",
    badge: "bg-rose-100 text-rose-700",
  },

  mathematics: {
    card: "bg-blue-50",
    iconBg: "bg-blue-100",
    border: "hover:border-blue-300",
    text: "text-blue-600",
    badge: "bg-blue-100 text-blue-700",
  },

  english: {
    card: "bg-violet-50",
    iconBg: "bg-violet-100",
    border: "hover:border-violet-300",
    text: "text-violet-600",
    badge: "bg-violet-100 text-violet-700",
  },

  hindi: {
    card: "bg-orange-50",
    iconBg: "bg-orange-100",
    border: "hover:border-orange-300",
    text: "text-orange-600",
    badge: "bg-orange-100 text-orange-700",
  },

  environment: {
    card: "bg-emerald-50",
    iconBg: "bg-emerald-100",
    border: "hover:border-emerald-300",
    text: "text-emerald-600",
    badge: "bg-emerald-100 text-emerald-700",
  },

  science: {
    card: "bg-cyan-50",
    iconBg: "bg-cyan-100",
    border: "hover:border-cyan-300",
    text: "text-cyan-600",
    badge: "bg-cyan-100 text-cyan-700",
  },

  "social-science": {
    card: "bg-amber-50",
    iconBg: "bg-amber-100",
    border: "hover:border-amber-300",
    text: "text-amber-600",
    badge: "bg-amber-100 text-amber-700",
  },

  sanskrit: {
    card: "bg-fuchsia-50",
    iconBg: "bg-fuchsia-100",
    border: "hover:border-fuchsia-300",
    text: "text-fuchsia-600",
    badge: "bg-fuchsia-100 text-fuchsia-700",
  },
};

/* =========================================================
   GAME CARD COLORS
========================================================= */

const gameStyles = [
  {
    card: "bg-rose-50",
    iconBg: "bg-rose-100",
    border: "hover:border-rose-300",
    text: "text-rose-600",
  },

  {
    card: "bg-blue-50",
    iconBg: "bg-blue-100",
    border: "hover:border-blue-300",
    text: "text-blue-600",
  },

  {
    card: "bg-amber-50",
    iconBg: "bg-amber-100",
    border: "hover:border-amber-300",
    text: "text-amber-600",
  },

  {
    card: "bg-emerald-50",
    iconBg: "bg-emerald-100",
    border: "hover:border-emerald-300",
    text: "text-emerald-600",
  },

  {
    card: "bg-violet-50",
    iconBg: "bg-violet-100",
    border: "hover:border-violet-300",
    text: "text-violet-600",
  },

  {
    card: "bg-cyan-50",
    iconBg: "bg-cyan-100",
    border: "hover:border-cyan-300",
    text: "text-cyan-600",
  },

  {
    card: "bg-orange-50",
    iconBg: "bg-orange-100",
    border: "hover:border-orange-300",
    text: "text-orange-600",
  },

  {
    card: "bg-fuchsia-50",
    iconBg: "bg-fuchsia-100",
    border: "hover:border-fuchsia-300",
    text: "text-fuchsia-600",
  },
];

/* =========================================================
   GET SUBJECT DATA
========================================================= */

function getSubjectData(
  standardParam: string,
  subjectParam: string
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

  return {
    standardData,
    subjectData,
  };
}

/* =========================================================
   GET SEO CONTENT
========================================================= */

function getSubjectContent(
  standardId: string,
  subjectId: string
) {
  return (
    gameContent.find(
      (item) =>
        item.standard === standardId &&
        item.subject === subjectId
    ) ?? null
  );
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
  } = await params;

  const data = getSubjectData(
    standardParam,
    subjectParam
  );

  if (!data) {
    return {};
  }

  const {
    standardData,
    subjectData,
  } = data;

  const content = getSubjectContent(
    standardData.slug,
    subjectData.slug
  );

  const title =
    content?.seoTitle ??
    `${standardData.title} ${subjectData.title} શૈક્ષણિક રમતો | નિશાળ`;

  const description =
    content?.seoDescription ??
    `${standardData.title}ના ${subjectData.title} વિષય માટે શૈક્ષણિક અને interactive games નિશાળ પર રમો અને શીખો.`;

  const canonicalUrl =
    `/games/${standardData.slug}/${subjectData.slug}`;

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

export default async function SubjectPage({
  params,
}: PageProps) {
  const {
    standard: standardParam,
    subject: subjectParam,
  } = await params;

  const data = getSubjectData(
    standardParam,
    subjectParam
  );

  if (!data) {
    notFound();
  }

  const {
    standardData,
    subjectData,
  } = data;

  const content = getSubjectContent(
    standardData.slug,
    subjectData.slug
  );

  /* =======================================================
     ACTIVE GAMES ONLY
  ======================================================= */

  const activeGames = subjectData.games.filter(
    (game) => game.isActive
  );

  const hasGames = activeGames.length > 0;

  const subjectUI =
    subjectStyles[subjectData.slug] ?? {
      card: "bg-slate-50",
      iconBg: "bg-slate-100",
      border: "hover:border-slate-300",
      text: "text-slate-600",
      badge: "bg-slate-100 text-slate-700",
    };

  return (
    <MainLayout>
      <main className="relative min-h-screen overflow-hidden bg-slate-50">

        {/* =====================================================
            BACKGROUND DECORATION
        ===================================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-80 h-80 w-80 rounded-full bg-violet-100/50 blur-3xl"
        />

        <section className="relative py-8 sm:py-10 lg:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

            {/* =================================================
                BACK
            ================================================= */}

            <Link
              href={`/games/${standardData.slug}`}
              className="
                group
                mb-7
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-slate-200
                bg-white
                px-4
                py-2
                text-sm
                font-bold
                text-slate-600
                shadow-sm
                transition-all
                duration-300
                hover:-translate-x-0.5
                hover:border-blue-200
                hover:text-blue-700
                hover:shadow-md
                sm:mb-9
                sm:text-base
              "
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>

              {standardData.title} ના વિષયો
            </Link>

            {/* =================================================
                HEADER
            ================================================= */}

            <header className="mb-9 sm:mb-11">

              {/* Badge */}

              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 shadow-sm sm:text-sm">
                <span aria-hidden="true">🎮</span>

                <span>
                  {standardData.title} • Learning Games
                </span>
              </div>

              {/* H1 */}

              <h1 className="mt-5 max-w-4xl text-3xl font-black leading-[1.45] tracking-tight text-slate-900 sm:text-4xl sm:leading-[1.4] lg:text-5xl lg:leading-[1.35]">
                <span className="block">
                  {standardData.title} {subjectData.title}
                </span>

                <span className="mt-1 block text-blue-600">
                  શૈક્ષણિક રમતો
                </span>
              </h1>

              {/* Description */}

              <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                {content?.seoDescription ??
                  `${standardData.title}ના ${subjectData.title} વિષય માટે શૈક્ષણિક અને interactive games.`}
              </p>

              {/* Quick Info */}

              <div className="mt-5 flex flex-wrap gap-2">

                <span
                  className={`
                    rounded-full
                    px-3
                    py-1.5
                    text-xs
                    font-bold
                    ${subjectUI.badge}
                  `}
                >
                  🎯 {subjectData.title}
                </span>

                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                  🎮 {activeGames.length}{" "}
                  {activeGames.length === 1
                    ? "Game"
                    : "Games"}
                </span>

                <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                  ⭐ Learn Through Play
                </span>

              </div>
            </header>

            {/* =================================================
                GAMES
            ================================================= */}

            <section>

              <div className="mb-5 flex items-end justify-between gap-4">

                <div>

                  <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">
                    {subjectData.title}ની શૈક્ષણિક રમતો
                  </h2>

                  <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base">
                    Game પસંદ કરો અને રમતાં રમતાં
                    શીખવાનું શરૂ કરો.
                  </p>

                </div>

                <span className="hidden rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-600 shadow-sm sm:inline-flex">
                  {activeGames.length}{" "}
                  {activeGames.length === 1
                    ? "Game"
                    : "Games"}
                </span>

              </div>

              {/* =================================================
                  GAME GRID
              ================================================= */}

              {hasGames ? (

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

                  {activeGames.map((game, index) => {

                    const style =
                      gameStyles[
                        index % gameStyles.length
                      ];

                    return (
                      <Link
                        key={game.slug}
                        href={`/games/${standardData.slug}/${subjectData.slug}/${game.slug}`}
                        className="group block h-full"
                      >

                        <article
                          className={`
                            relative
                            flex
                            min-h-[245px]
                            h-full
                            flex-col
                            overflow-hidden
                            rounded-3xl
                            border
                            border-slate-200
                            ${style.card}
                            p-5
                            shadow-sm
                            transition-all
                            duration-300
                            hover:-translate-y-1
                            hover:shadow-xl
                            ${style.border}
                            sm:p-6
                          `}
                        >

                          {/* Decorative circle */}

                          <div
                            aria-hidden="true"
                            className="
                              pointer-events-none
                              absolute
                              -right-10
                              -top-10
                              h-28
                              w-28
                              rounded-full
                              bg-white/60
                              transition-transform
                              duration-500
                              group-hover:scale-[1.6]
                            "
                          />

                          <div
                            aria-hidden="true"
                            className="
                              pointer-events-none
                              absolute
                              -bottom-12
                              -left-10
                              h-24
                              w-24
                              rounded-full
                              bg-white/40
                            "
                          />

                          <div className="relative">

                            {/* Game Icon */}

                            <div
                              className={`
                                flex
                                h-14
                                w-14
                                items-center
                                justify-center
                                rounded-2xl
                                ${style.iconBg}
                                text-3xl
                                shadow-sm
                                transition-all
                                duration-300
                                group-hover:scale-110
                                group-hover:rotate-3
                                sm:h-16
                                sm:w-16
                                sm:text-4xl
                              `}
                            >
                              <span aria-hidden="true">
                                🎮
                              </span>
                            </div>

                            {/* Game Title */}

                            <h3 className="mt-5 text-xl font-black leading-[1.35] text-slate-900">
                              {game.title}
                            </h3>

                            {/* Game Type */}

                            <div className="mt-3">
                              <span className="inline-flex rounded-full bg-white/70 px-3 py-1.5 text-xs font-bold text-slate-600">
                                🎯 {game.type}
                              </span>
                            </div>

                          </div>

                          {/* Action */}

                          <div className="relative mt-auto flex items-center justify-between pt-6">

                            <span
                              className={`
                                text-sm
                                font-black
                                ${style.text}
                                sm:text-base
                              `}
                            >
                              Game રમો
                            </span>

                            <span
                              className={`
                                flex
                                h-9
                                w-9
                                items-center
                                justify-center
                                rounded-full
                                bg-white
                                text-base
                                font-bold
                                shadow-sm
                                transition-all
                                duration-300
                                group-hover:translate-x-1
                                ${style.text}
                              `}
                              aria-hidden="true"
                            >
                              →
                            </span>

                          </div>

                        </article>

                      </Link>
                    );
                  })}

                </div>

              ) : (

                /* =================================================
                    EMPTY STATE
                ================================================= */

                <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm sm:p-14">

                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-4xl">
                    <span aria-hidden="true">🎮</span>
                  </div>

                  <h2 className="mt-5 text-xl font-black text-slate-900 sm:text-2xl">
                    Games ટૂંક સમયમાં ઉમેરવામાં આવશે
                  </h2>

                  <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
                    {standardData.title}ના{" "}
                    {subjectData.title} વિષય માટે હાલમાં
                    કોઈ શૈક્ષણિક game ઉપલબ્ધ નથી.
                  </p>

                  <Link
                    href={`/games/${standardData.slug}`}
                    className="mt-6 inline-flex items-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700"
                  >
                    ← {standardData.title}ના વિષયો
                  </Link>

                </div>

              )}

            </section>

            {/* =================================================
                SEO CONTENT
            ================================================= */}

            {content && (

              <section className="mt-10 sm:mt-12">

                <div className="mb-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                    📖 Game Based Learning
                  </span>
                </div>

                <div className="space-y-6">

                  {/* Main SEO Content */}

                  <article
                    className="
                      relative
                      overflow-hidden
                      rounded-3xl
                      border
                      border-slate-200
                      bg-white
                      p-6
                      shadow-sm
                      sm:p-8
                      lg:p-10
                    "
                  >

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-50"
                    />

                    <div className="relative">

                      <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
                        {standardData.title}{" "}
                        {subjectData.title} Games વિશે
                      </h2>

                      <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                        {content.seoContent}
                      </p>

                    </div>

                  </article>

                  {/* Benefits */}

                  {content.benefits.length > 0 && (

                    <article
                      className="
                        relative
                        overflow-hidden
                        rounded-3xl
                        border
                        border-slate-200
                        bg-white
                        p-6
                        shadow-sm
                        sm:p-8
                      "
                    >

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-emerald-50"
                      />

                      <div className="relative">

                        <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
                          આ Gamesથી શું શીખવામાં મદદ મળશે?
                        </h2>

                        <ul className="mt-6 grid gap-3 sm:grid-cols-2">

                          {content.benefits.map(
                            (benefit, index) => (

                              <li
                                key={`${benefit}-${index}`}
                                className="
                                  flex
                                  items-start
                                  gap-3
                                  rounded-2xl
                                  bg-slate-50
                                  p-4
                                  text-sm
                                  leading-6
                                  text-slate-700
                                  sm:text-base
                                "
                              >

                                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-black text-emerald-700">
                                  ✓
                                </span>

                                <span>
                                  {benefit}
                                </span>

                              </li>

                            )
                          )}

                        </ul>

                      </div>

                    </article>

                  )}

                  {/* Learning Context */}

                  <article
                    className="
                      rounded-3xl
                      border
                      border-slate-200
                      bg-white
                      p-6
                      shadow-sm
                      sm:p-8
                    "
                  >

                    <div className="rounded-2xl bg-slate-50 p-5 sm:p-6">

                      <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
                        વિદ્યાર્થીઓ માટે Game Based Learning
                      </h2>

                      <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                        શૈક્ષણિક games દ્વારા વિદ્યાર્થીઓ
                        શીખેલા conceptsનું પુનરાવર્તન કરી શકે
                        છે અને practice દ્વારા પોતાની સમજ
                        મજબૂત બનાવી શકે છે.{" "}
                        {standardData.title}ના{" "}
                        {subjectData.title} વિષય માટે ઉપલબ્ધ
                        games learningને વધુ interactive
                        બનાવવામાં મદદ કરી શકે છે.
                      </p>

                    </div>

                  </article>

                </div>

              </section>

            )}

            {/* =================================================
                RELATED LINKS
            ================================================= */}

            <section className="mt-8 sm:mt-10">

              <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
                વધુ શીખો
              </h2>

              <div className="mt-4 flex flex-wrap gap-3">

                <Link
                  href="/games"
                  className="
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    px-4
                    py-3
                    text-sm
                    font-bold
                    text-slate-700
                    shadow-sm
                    transition-all
                    hover:-translate-y-0.5
                    hover:border-blue-300
                    hover:text-blue-600
                    hover:shadow-md
                  "
                >
                  🎮 બધા Games
                </Link>

                <Link
                  href="/learning"
                  className="
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    px-4
                    py-3
                    text-sm
                    font-bold
                    text-slate-700
                    shadow-sm
                    transition-all
                    hover:-translate-y-0.5
                    hover:border-violet-300
                    hover:text-violet-600
                    hover:shadow-md
                  "
                >
                  📚 Learning Activities
                </Link>

                <Link
                  href={`/learning/${standardData.slug.replace(
                    "standard-",
                    ""
                  )}/${subjectData.slug}`}
                  className="
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    px-4
                    py-3
                    text-sm
                    font-bold
                    text-slate-700
                    shadow-sm
                    transition-all
                    hover:-translate-y-0.5
                    hover:border-emerald-300
                    hover:text-emerald-600
                    hover:shadow-md
                  "
                >
                  📖 {subjectData.title} Learning
                </Link>

              </div>

            </section>

          </div>
        </section>

      </main>
    </MainLayout>
  );
}