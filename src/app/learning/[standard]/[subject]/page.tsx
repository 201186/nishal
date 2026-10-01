import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { learningData } from "@/sections/learning/data/learningData";
import { learningContent } from "@/sections/learning/content";

type PageProps = {
  params: Promise<{
    standard: string;
    subject: string;
  }>;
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
   ACTIVITY COLORS
   Each activity gets a different light color
========================================================= */

const activityStyles = [
  {
    card: "bg-rose-50",
    iconBg: "bg-rose-100",
    border: "hover:border-rose-300",
    text: "text-rose-600",
    badge: "bg-rose-100 text-rose-700",
  },

  {
    card: "bg-blue-50",
    iconBg: "bg-blue-100",
    border: "hover:border-blue-300",
    text: "text-blue-600",
    badge: "bg-blue-100 text-blue-700",
  },

  {
    card: "bg-amber-50",
    iconBg: "bg-amber-100",
    border: "hover:border-amber-300",
    text: "text-amber-600",
    badge: "bg-amber-100 text-amber-700",
  },

  {
    card: "bg-emerald-50",
    iconBg: "bg-emerald-100",
    border: "hover:border-emerald-300",
    text: "text-emerald-600",
    badge: "bg-emerald-100 text-emerald-700",
  },

  {
    card: "bg-violet-50",
    iconBg: "bg-violet-100",
    border: "hover:border-violet-300",
    text: "text-violet-600",
    badge: "bg-violet-100 text-violet-700",
  },

  {
    card: "bg-cyan-50",
    iconBg: "bg-cyan-100",
    border: "hover:border-cyan-300",
    text: "text-cyan-600",
    badge: "bg-cyan-100 text-cyan-700",
  },

  {
    card: "bg-orange-50",
    iconBg: "bg-orange-100",
    border: "hover:border-orange-300",
    text: "text-orange-600",
    badge: "bg-orange-100 text-orange-700",
  },

  {
    card: "bg-fuchsia-50",
    iconBg: "bg-fuchsia-100",
    border: "hover:border-fuchsia-300",
    text: "text-fuchsia-600",
    badge: "bg-fuchsia-100 text-fuchsia-700",
  },
];

/* =========================================================
   SUBJECT ALIASES
========================================================= */

const subjectAliases: Record<string, string[]> = {
  gujarati: ["gujarati"],

  maths: ["maths", "mathematics"],
  mathematics: ["mathematics", "maths"],
  math: ["math", "maths", "mathematics"],

  english: ["english"],
  hindi: ["hindi"],

  environment: ["environment"],
  environmental: ["environment"],
  "environmental-science": ["environment"],

  science: ["science"],

  "social-science": ["social-science"],
  socialscience: ["social-science"],
  "social-studies": ["social-science"],

  sanskrit: ["sanskrit"],
};

/* =========================================================
   DATA
========================================================= */

function getSubjectData(
  standardParam: string,
  subjectParam: string
) {
  const standardId = standardParam.startsWith("standard-")
    ? standardParam
    : `standard-${standardParam}`;

  const standard = learningData.find(
    (item) => item.id === standardId
  );

  if (!standard) {
    return null;
  }

  const subjectParamLower =
    subjectParam.toLowerCase();

  let subject = standard.subjects.find(
    (item) => item.id === subjectParamLower
  );

  if (!subject) {
    const possibleIds =
      subjectAliases[subjectParamLower] ?? [
        subjectParamLower,
      ];

    subject = standard.subjects.find((item) =>
      possibleIds.includes(item.id)
    );
  }

  if (!subject) {
    return null;
  }

  const content =
    learningContent[standard.id]?.[subject.id] ??
    null;

  return {
    standard,
    subject,
    content,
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
  } = await params;

 const data = getSubjectData(
    standardParam,
    subjectParam
  );

  if (!data) {
    return {};
  }

  const {
    standard,
    subject,
    content,
  } = data;

  const title =
    content?.seoTitle ??
    `${standard.name} ${subject.name} શૈક્ષણિક પ્રવૃત્તિઓ | નિશાળ`;

  const description =
    content?.seoDescription ??
    `${standard.name} માટે ${subject.name} ની શૈક્ષણિક પ્રવૃત્તિઓ નિશાળ પર શીખો.`;

  const canonicalUrl =
    `/learning/${standard.id}/${subject.id}`;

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
    standard,
    subject,
    content,
  } = data;

  const ui =
    subjectStyles[subject.id] ?? {
      card: "bg-slate-50",
      iconBg: "bg-slate-100",
      border: "hover:border-slate-300",
      text: "text-slate-600",
      badge: "bg-slate-100 text-slate-700",
    };

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50">

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-violet-100/50 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 top-80 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />

      <section className="relative py-8 sm:py-10 lg:py-14">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* =================================================
              BACK
          ================================================= */}

          <Link
            href={`/learning/${standard.id}`}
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

            {standard.name} ના વિષયો
          </Link>

          {/* =================================================
              HEADER
          ================================================= */}

          <header className="mb-9 sm:mb-11">

            <div className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-xs font-bold text-violet-700 shadow-sm sm:text-sm">
              <span>{subject.icon}</span>
              <span>{standard.name} • Learning</span>
            </div>

            <h1 className="mt-4 max-w-4xl text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {content?.h1 ??
                `${standard.name} ${subject.name} શૈક્ષણિક પ્રવૃત્તિઓ`}
            </h1>

            {content?.intro ? (
              <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                {content.intro}
              </p>
            ) : (
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                શીખવા માટે પ્રવૃત્તિ પસંદ કરો.
              </p>
            )}

            {/* Quick info */}

            <div className="mt-5 flex flex-wrap gap-2">

              <span
                className={`
                  rounded-full
                  px-3
                  py-1.5
                  text-xs
                  font-bold
                  ${ui.badge}
                `}
              >
                {subject.icon} {subject.name}
              </span>

              <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                📚 {subject.activities.length} પ્રવૃત્તિઓ
              </span>

              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                ⭐ Interactive Learning
              </span>

            </div>

          </header>

          {/* =================================================
              ACTIVITIES
          ================================================= */}

          <section>

            <div className="mb-5 flex items-end justify-between gap-4">

              <div>
                <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">
                  શીખવા માટેની પ્રવૃત્તિઓ
                </h2>

                <p className="mt-1 text-sm text-slate-600">
                  પ્રવૃત્તિ પસંદ કરો અને શીખવાનું શરૂ કરો.
                </p>
              </div>

              <span className="hidden rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-600 shadow-sm sm:inline-flex">
                {subject.activities.length} Activities
              </span>

            </div>

            {subject.activities.length > 0 ? (

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

                {subject.activities.map(
                  (activity, index) => {

                    /* -----------------------------------------
                       Every activity gets a different color
                    ----------------------------------------- */

                    const activityStyle =
                      activityStyles[
                        index % activityStyles.length
                      ];

                    return (
                      <Link
                        key={activity.id}
                        href={`/learning/${standard.id}/${subject.id}/${activity.id}`}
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
                            ${activityStyle.card}
                            p-5
                            shadow-sm
                            transition-all
                            duration-300
                            hover:-translate-y-1
                            hover:shadow-xl
                            ${activityStyle.border}
                            sm:p-6
                          `}
                        >

                          {/* ===================================
                              DECORATIVE CIRCLE
                          =================================== */}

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

                            {/* Activity Icon */}

                            <div
                              className={`
                                flex
                                h-14
                                w-14
                                items-center
                                justify-center
                                rounded-2xl
                                ${activityStyle.iconBg}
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
                              {activity.icon}
                            </div>

                            {/* Activity Title */}

                            <h3 className="mt-5 text-xl font-black text-slate-900">
                              {activity.title}
                            </h3>

                            {/* Activity Description */}

                            <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
                              {activity.description}
                            </p>

                          </div>

                          {/* ===================================
                              ACTION
                          =================================== */}

                          <div className="relative mt-auto flex items-center justify-between pt-6">

                            <span
                              className={`
                                text-sm
                                font-black
                                ${activityStyle.text}
                                sm:text-base
                              `}
                            >
                              શીખવાનું શરૂ કરો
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
                                ${activityStyle.text}
                              `}
                            >
                              →
                            </span>

                          </div>

                        </article>

                      </Link>
                    );
                  }
                )}

              </div>

            ) : (

              /* =================================================
                  EMPTY STATE
              ================================================= */

              <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm sm:p-14">

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-violet-50 text-4xl">
                  📚
                </div>

                <h3 className="mt-5 text-xl font-black text-slate-900 sm:text-2xl">
                  આ વિષયની સામગ્રી ટૂંક સમયમાં ઉમેરવામાં આવશે
                </h3>

                <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
                  આ વિષય માટેની શૈક્ષણિક પ્રવૃત્તિઓ
                  ટૂંક સમયમાં ઉપલબ્ધ થશે.
                </p>

              </div>

            )}

          </section>

          {/* =================================================
              SEO CONTENT
          ================================================= */}

          {content?.sections &&
            content.sections.length > 0 && (

              <section className="mt-10 sm:mt-12">

                <div className="mb-5">

                  <span className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
                    📖 Learning Resources
                  </span>

                </div>

                <div className="space-y-6">

                  {content.sections.map((section) => (

                    <article
                      key={section.heading}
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

                      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-50" />

                      <div className="relative">

                        {/* H2 */}

                        <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
                          {section.heading}
                        </h2>

                        {/* Paragraphs */}

                        {section.paragraphs?.map(
                          (paragraph, index) => (
                            <p
                              key={index}
                              className="mt-4 max-w-4xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8"
                            >
                              {paragraph}
                            </p>
                          )
                        )}

                        {/* Benefits */}

                        {section.benefits &&
                          section.benefits.length > 0 && (

                            <ul className="mt-6 grid gap-3 sm:grid-cols-2">

                              {section.benefits.map(
                                (benefit, index) => (

                                  <li
                                    key={index}
                                    className="
                                      flex
                                      items-start
                                      gap-3
                                      rounded-2xl
                                      bg-violet-50/70
                                      p-3
                                      text-sm
                                      leading-6
                                      text-slate-700
                                      sm:p-4
                                      sm:text-base
                                    "
                                  >

                                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-black text-violet-700">
                                      ✓
                                    </span>

                                    <span>
                                      {benefit}
                                    </span>

                                  </li>

                                )
                              )}

                            </ul>

                          )}

                      </div>

                    </article>

                  ))}

                </div>

              </section>

            )}

        </div>

      </section>

    </main>
  );
}