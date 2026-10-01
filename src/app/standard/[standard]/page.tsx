import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";

import Container from "@/components/ui/Container";
import SubjectCard from "@/sections/home/Subjects/SubjectCard";
import { subjectsByStandard } from "@/sections/home/Subjects/data";

interface PageProps {
  params: Promise<{
    standard: string;
  }>;
}

/* =========================================================
   STANDARD DATA
========================================================= */

function getStandardNumber(standardParam: string) {
  const standardNumber = Number(standardParam);

  if (
    Number.isNaN(standardNumber) ||
    standardNumber < 1 ||
    standardNumber > 8
  ) {
    return null;
  }

  return standardNumber;
}

/* =========================================================
   SEO METADATA
========================================================= */

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { standard: standardParam } = await params;

  const standardNumber = getStandardNumber(standardParam);

  if (standardNumber === null) {
    return {};
  }

  const title = `Standard ${standardNumber} Educational Resources | Nishal`;

  const description = `Explore educational resources, subjects, learning activities, and study content for Standard ${standardNumber} on Nishal.`;

  const canonicalUrl = `/standard/${standardNumber}`;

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

export default async function StandardPage({
  params,
}: PageProps) {
  const { standard } = await params;

  const standardNumber = getStandardNumber(standard);

  if (standardNumber === null) {
    notFound();
  }

  const subjects =
    subjectsByStandard[
      standardNumber as keyof typeof subjectsByStandard
    ];

  return (
    <main className="py-16">
      <Container>
        {/* Back Button */}

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-blue-600 transition-colors hover:text-blue-700"
        >
          <ChevronLeft size={18} />
          Back to Home
        </Link>

        {/* Hero Banner */}

        <div className="mt-8 rounded-3xl bg-gradient-to-r from-blue-600 via-cyan-500 to-sky-500 p-10 text-white">
          <p className="text-sm uppercase tracking-widest opacity-90">
            STANDARD
          </p>

          <h1 className="mt-3 text-5xl font-bold">
            Standard {standardNumber}
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-blue-50">
            Explore the available educational content and learning resources
            for this standard.
          </p>
        </div>

        {/* Subjects */}

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              title={subject.title}
              description="Explore the available learning resources for this subject."
              href={`/standard/${standardNumber}/${subject.id}`}
              icon={subject.icon}
              color={subject.color}
            />
          ))}
        </div>
      </Container>
    </main>
  );
}