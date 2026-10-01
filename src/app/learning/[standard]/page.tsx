import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { learningData } from "@/sections/learning/data/learningData";

type PageProps = {
  params: Promise<{
    standard: string;
  }>;
};

/* =========================================================
   SUBJECT UI
========================================================= */

const subjectStyles: Record<
  string,
  {
    iconBg: string;
    cardBg: string;
    border: string;
    text: string;
    badge: string;
  }
> = {
  gujarati: {
    iconBg: "bg-rose-100",
    cardBg: "bg-rose-50",
    border: "hover:border-rose-300",
    text: "text-rose-600",
    badge: "bg-rose-100 text-rose-700",
  },

  mathematics: {
    iconBg: "bg-blue-100",
    cardBg: "bg-blue-50",
    border: "hover:border-blue-300",
    text: "text-blue-600",
    badge: "bg-blue-100 text-blue-700",
  },

  english: {
    iconBg: "bg-violet-100",
    cardBg: "bg-violet-50",
    border: "hover:border-violet-300",
    text: "text-violet-600",
    badge: "bg-violet-100 text-violet-700",
  },

  hindi: {
    iconBg: "bg-orange-100",
    cardBg: "bg-orange-50",
    border: "hover:border-orange-300",
    text: "text-orange-600",
    badge: "bg-orange-100 text-orange-700",
  },

  environment: {
    iconBg: "bg-emerald-100",
    cardBg: "bg-emerald-50",
    border: "hover:border-emerald-300",
    text: "text-emerald-600",
    badge: "bg-emerald-100 text-emerald-700",
  },

  science: {
    iconBg: "bg-cyan-100",
    cardBg: "bg-cyan-50",
    border: "hover:border-cyan-300",
    text: "text-cyan-600",
    badge: "bg-cyan-100 text-cyan-700",
  },

  "social-science": {
    iconBg: "bg-amber-100",
    cardBg: "bg-amber-50",
    border: "hover:border-amber-300",
    text: "text-amber-600",
    badge: "bg-amber-100 text-amber-700",
  },

  sanskrit: {
    iconBg: "bg-fuchsia-100",
    cardBg: "bg-fuchsia-50",
    border: "hover:border-fuchsia-300",
    text: "text-fuchsia-600",
    badge: "bg-fuchsia-100 text-fuchsia-700",
  },
};

/* =========================================================
   METADATA
========================================================= */

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { standard: standardId } = await params;

  const standard = learningData.find(
    (item) => item.id === standardId
  );

  if (!standard) {
    return {};
  }

  const title =
    standard.seoTitle ??
    `${standard.name} માટે શૈક્ષણિક પ્રવૃત્તિઓ | નિશાળ`;

  const description =
    standard.seoDescription ??
    `${standard.name} ના વિદ્યાર્થીઓ માટે રસપ્રદ શૈક્ષણિક પ્રવૃત્તિઓ નિશાળ પર શીખો.`;

  return {
    title,
    description,

    alternates: {
      canonical: `/learning/${standard.id}`,
    },

    openGraph: {
      title,
      description,
      url: `/learning/${standard.id}`,
      siteName: "Nishal",
      type: "website",
    },
  };
}

/* =========================================================
   PAGE
========================================================= */

export default async function StandardPage({
  params,
}: PageProps) {
  const { standard: standardId } = await params;

  const standard = learningData.find(
    (item) => item.id === standardId
  );

  if (!standard) {
    notFound();
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50">

      {/* =====================================================
          BACKGROUND DECORATION
      ===================================================== */}

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-violet-100/50 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 top-80 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />

      <section className="relative py-8 sm:py-10 lg:py-14">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* =================================================
              BACK
          ================================================= */}

          <Link
            href="/learning"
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
              hover:border-violet-200
              hover:text-violet-700
              hover:shadow-md
              sm:mb-9
              sm:text-base
            "
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>

            બધા ધોરણ
          </Link>

          {/* =================================================
              HEADER
          ================================================= */}

          <header className="mb-8 sm:mb-10">

            <div className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-xs font-bold text-violet-700 shadow-sm sm:text-sm">
              <span>📚</span>
              <span>નિશાળ Learning</span>
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {standard.name}
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              વિષય પસંદ કરો અને શીખવાનું શરૂ કરો.
              અહીં તમને વિષયવાર શૈક્ષણિક સામગ્રી અને
              પ્રવૃત્તિઓ મળશે.
            </p>

            {/* Quick Info */}

            <div className="mt-5 flex flex-wrap gap-2">

              <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
                📖 {standard.subjects.length} વિષયો
              </span>

              <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                📝 વિષયવાર સામગ્રી
              </span>

              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                ⭐ શીખો અને practice કરો
              </span>

            </div>

          </header>

          {/* =================================================
              SUBJECTS
          ================================================= */}

          {standard.subjects.length > 0 ? (

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">

              {standard.subjects.map((subject) => {

                const ui =
                  subjectStyles[subject.id] ??
                  {
                    iconBg: "bg-slate-100",
                    cardBg: "bg-slate-50",
                    border: "hover:border-slate-300",
                    text: "text-slate-600",
                    badge: "bg-slate-100 text-slate-700",
                  };

                const activityCount =
                  subject.activities.length;

                return (
                  <Link
                    key={subject.id}
                    href={`/learning/${standard.id}/${subject.id}`}
                    className="group block h-full"
                  >

                    <article
                      className={`
                        relative
                        flex
                        min-h-[265px]
                        h-full
                        flex-col
                        overflow-hidden
                        rounded-3xl
                        border
                        border-slate-200
                        ${ui.cardBg}
                        p-5
                        shadow-sm
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:shadow-xl
                        ${ui.border}
                        sm:p-6
                      `}
                    >

                      {/* Decorative circle */}

                      <div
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

                        {/* Icon */}

                        <div
                          className={`
                            flex
                            h-14
                            w-14
                            items-center
                            justify-center
                            rounded-2xl
                            ${ui.iconBg}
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
                          {subject.icon}
                        </div>

                        {/* Subject */}

                        <h2 className="mt-5 text-xl font-black text-slate-900">
                          {subject.name}
                        </h2>

                        {/* Activity Badge */}

                        <div className="mt-3">

                          <span
                            className={`
                              inline-flex
                              rounded-full
                              px-3
                              py-1.5
                              text-xs
                              font-bold
                              ${ui.badge}
                            `}
                          >
                            📚 {activityCount} પ્રવૃત્તિઓ
                          </span>

                        </div>

                      </div>

                      {/* Action */}

                      <div className="relative mt-auto flex items-center justify-between pt-6">

                        <span
                          className={`
                            text-sm
                            font-black
                            ${ui.text}
                            sm:text-base
                          `}
                        >
                          વિષય ખોલો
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
                            ${ui.text}
                          `}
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

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-violet-50 text-4xl">
                📚
              </div>

              <h2 className="mt-5 text-xl font-black text-slate-900 sm:text-2xl">
                સામગ્રી ટૂંક સમયમાં ઉમેરવામાં આવશે
              </h2>

              <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
                આ ધોરણ માટેની શૈક્ષણિક સામગ્રી અને
                પ્રવૃત્તિઓ ટૂંક સમયમાં ઉપલબ્ધ થશે.
              </p>

            </div>
          )}

          {/* =================================================
              SEO CONTENT
          ================================================= */}

          {standard.seoContent && (
            <section className="relative mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:mt-12 sm:p-8 lg:p-10">

              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-50" />

              <div className="relative">

                <div className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
                  📖 Learning Resources
                </div>

                <h2 className="mt-4 text-xl font-black text-slate-900 sm:text-2xl">
                  {standard.name} માટે શૈક્ષણિક પ્રવૃત્તિઓ
                </h2>

                <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                  {standard.seoContent}
                </p>

              </div>

            </section>
          )}

        </div>
      </section>
    </main>
  );
}