import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

import { MainLayout } from "@/components/layout";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Read the disclaimer for Nishal and understand the general terms regarding our educational content, activities, games, and resources.",
};

const sections = [
  {
    title: "Educational Content",
    content: (
      <>
        <p>
          Nishal provides learning activities, educational games, educational
          articles, and other educational resources for students and learners.
        </p>

        <p className="mt-4">
          We make reasonable efforts to provide useful and understandable
          content. However, we do not guarantee that every piece of information
          is complete, current, or suitable for every learner.
        </p>
      </>
    ),
  },
  {
    title: "External Links",
    content: (
      <p>
        Nishal may contain links to external websites or resources. We are not
        responsible for the content, availability, or practices of external
        websites. Users should review the applicable information and policies
        of those websites.
      </p>
    ),
  },
  {
    title: "General Information",
    content: (
      <p>
        Content published on Nishal is provided for general educational and
        informational purposes. It should not be considered a substitute for
        professional advice, instruction, or guidance from a qualified teacher,
        educational institution, or other appropriate professional.
      </p>
    ),
  },
  {
    title: "Accuracy of Information",
    content: (
      <>
        <p>
          We may update, modify, or remove content from time to time as the
          website develops.
        </p>

        <p className="mt-4">
          If you notice an error, broken information, or outdated content,
          please contact us so that we can review it.
        </p>
      </>
    ),
  },
];

export default function DisclaimerPage() {
  return (
    <MainLayout>
      <div>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-blue-50/70 to-white py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                <FileText size={16} aria-hidden="true" />
                Legal Information
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Disclaimer
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                The information and educational resources provided on Nishal
                are intended for general educational and informational
                purposes.
              </p>
            </div>
          </div>
        </section>

        {/* Disclaimer Content */}
        <section className="py-16 lg:py-20">
          <article className="mx-auto max-w-4xl px-6">
            <div className="space-y-12 text-[17px] leading-8 text-slate-600">
              {sections.map((section) => (
                <section key={section.title}>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    {section.title}
                  </h2>

                  <div className="mt-5">{section.content}</div>
                </section>
              ))}

              {/* Contact */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Contact Us
                </h2>

                <p className="mt-5">
                  If you have questions about this disclaimer or any content on
                  Nishal, please contact us through our Contact page.
                </p>

                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Contact Us
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </section>
            </div>

            {/* Important Notice */}
            <div className="mt-16 rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-10">
              <h2 className="text-2xl font-bold text-slate-900">
                Important Notice
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                By using Nishal, you acknowledge that the educational content
                available on the website is provided for general informational
                and learning purposes.
              </p>
            </div>

            {/* Last Updated */}
            <p className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500">
              Last updated: October 1, 2026
            </p>
          </article>
        </section>
      </div>
    </MainLayout>
  );
}