import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import Container from "@/components/ui/Container";
import Dashboard from "@/sections/subject";

interface PageProps {
  params: Promise<{
    standard: string;
    subject: string;
  }>;
}

/* =========================================================
   VALIDATE STANDARD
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
  const {
    standard,
    subject,
  } = await params;

  const standardNumber = getStandardNumber(standard);

  if (standardNumber === null || !subject) {
    return {};
  }

  const subjectName = subject
    .replaceAll("-", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

  const title = `${subjectName} – Standard ${standardNumber} | Nishal`;

  const description = `Explore ${subjectName} educational resources and learning content for Standard ${standardNumber} on Nishal.`;

  const canonicalUrl =
    `/standard/${standardNumber}/${subject}`;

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
    standard,
    subject,
  } = await params;

  const standardNumber = getStandardNumber(standard);

  if (standardNumber === null || !subject) {
    notFound();
  }

  return (
    <main className="py-16">
      <Container>

        {/* Back Button */}

        <Link
          href={`/standard/${standardNumber}`}
          className="inline-flex items-center gap-2 text-blue-600 transition-colors hover:text-blue-700"
        >
          <ChevronLeft size={18} />
          Back to Subjects
        </Link>

        {/* Hero */}

        <div className="mt-8 rounded-3xl bg-gradient-to-r from-blue-600 via-cyan-500 to-sky-500 p-10 text-white">

          <span className="rounded-full bg-white/20 px-4 py-2 text-sm">
            Standard {standardNumber}
          </span>

          <h1 className="mt-5 text-5xl font-bold capitalize">
            {subject.replaceAll("-", " ")}
          </h1>

          <p className="mt-4 text-lg text-blue-100">
            Select what you want to explore.
          </p>

        </div>

        {/* Subject Dashboard */}

        <Dashboard
          standard={standardNumber}
          subject={subject}
        />

      </Container>
    </main>
  );
}