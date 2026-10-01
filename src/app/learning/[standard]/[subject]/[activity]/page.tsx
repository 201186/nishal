import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { learningData } from "@/sections/learning/data/learningData";

type PageProps = {
  params: Promise<{
    standard: string;
    subject: string;
    activity: string;
  }>;
};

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
   GET ACTIVITY DATA
========================================================= */

function getActivityData(
  standardParam: string,
  subjectParam: string,
  activityId: string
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

  const subjectParamLower = subjectParam.toLowerCase();

  /*
   * First try exact subject ID.
   */
  let subject = standard.subjects.find(
    (item) => item.id === subjectParamLower
  );

  /*
   * Then try supported aliases.
   */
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

  const activity = subject.activities.find(
    (item) => item.id === activityId
  );

  if (!activity) {
    return null;
  }

  return {
    standard,
    subject,
    activity,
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
    activity: activityId,
  } = await params;

  const data = getActivityData(
    standardParam,
    subjectParam,
    activityId
  );

  if (!data) {
    return {};
  }

  const {
    standard,
    subject,
    activity,
  } = data;

  const title =
    activity.seoTitle ??
    `${activity.title} | ${standard.name} ${subject.name} | નિશાળ`;

  const description =
    activity.seoDescription ??
    `${standard.name} ${subject.name} માટે ${activity.title} શીખો. નિશાળ પર રસપ્રદ અને ઇન્ટરેક્ટિવ શૈક્ષણિક પ્રવૃત્તિ દ્વારા સરળતાથી શીખો.`;

  const canonicalUrl =
    `/learning/${standard.id}/${subject.id}/${activity.id}`;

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
      type: "article",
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

export default async function ActivityPage({
  params,
}: PageProps) {
  const {
    standard: standardParam,
    subject: subjectParam,
    activity: activityId,
  } = await params;

  const data = getActivityData(
    standardParam,
    subjectParam,
    activityId
  );

  if (!data) {
    notFound();
  }

  const {
    standard,
    subject,
    activity,
  } = data;

  /* =======================================================
     ACTUAL HTML ACTIVITY
  ======================================================= */

  const htmlPath =
    `/learning/${standard.id}/${subject.id}/${activity.id}.html`;

  return (
    <main className="w-full bg-white">

      {/* =================================================
          SEO / NAVIGATION HEADER
      ================================================= */}

      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">

          {/* Breadcrumb */}

          <nav
            aria-label="Breadcrumb"
            className="text-xs text-slate-500 sm:text-sm"
          >
            <Link
              href="/learning"
              className="transition-colors hover:text-violet-700"
            >
              Learning
            </Link>

            <span
              aria-hidden="true"
              className="mx-2"
            >
              /
            </span>

            <Link
              href={`/learning/${standard.id}`}
              className="transition-colors hover:text-violet-700"
            >
              {standard.name}
            </Link>

            <span
              aria-hidden="true"
              className="mx-2"
            >
              /
            </span>

            <Link
              href={`/learning/${standard.id}/${subject.id}`}
              className="transition-colors hover:text-violet-700"
            >
              {subject.name}
            </Link>

            <span
              aria-hidden="true"
              className="mx-2"
            >
              /
            </span>

            <span className="font-semibold text-slate-700">
              {activity.title}
            </span>
          </nav>

          {/* Title */}

          <div className="mt-3">
            <h1 className="text-xl font-black text-slate-900 sm:text-2xl">
              {activity.title}
            </h1>

            <p className="mt-1 text-sm text-slate-600 sm:text-base">
              {standard.name} • {subject.name}
            </p>
          </div>

        </div>
      </section>

      {/* =================================================
          ACTIVITY
      ================================================= */}

      <section
        aria-label={`${activity.title} શૈક્ષણિક પ્રવૃત્તિ`}
        className="w-full"
      >
        <iframe
          src={htmlPath}
          title={`${activity.title} - ${standard.name} ${subject.name}`}
          className="
            block
            h-[calc(100vh-145px)]
            min-h-[650px]
            w-full
            border-0
            bg-white
            sm:h-[calc(100vh-150px)]
            sm:min-h-[700px]
            xl:h-[calc(100vh-160px)]
          "
          loading="eager"
          allowFullScreen
        />
      </section>

    </main>
  );
}