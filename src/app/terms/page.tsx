import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileCheck } from "lucide-react";

import { MainLayout } from "@/components/layout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the Terms & Conditions governing the use of Nishal, including website usage, educational content, intellectual property, and user responsibilities.",
};

const lastUpdated = "October 1, 2026";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: (
      <p>
        By accessing or using Nishal, you agree to comply with these Terms &
        Conditions. If you do not agree with any part of these terms, please
        discontinue using the website.
      </p>
    ),
  },
  {
    title: "2. Educational Purpose",
    content: (
      <>
        <p>
          Nishal provides educational content, learning activities,
          educational games, educational articles, and other educational
          resources for general learning and informational purposes.
        </p>

        <p className="mt-4">
          The availability and type of content may change as the website
          develops.
        </p>
      </>
    ),
  },
  {
    title: "3. User Responsibilities",
    content: (
      <>
        <p>
          When using Nishal, users are expected to use the website responsibly
          and respectfully.
        </p>

        <ul className="mt-5 list-disc space-y-3 pl-6">
          <li>Do not misuse or attempt to disrupt the website.</li>
          <li>
            Do not attempt to gain unauthorized access to the website or its
            systems.
          </li>
          <li>
            Do not copy, reproduce, or redistribute protected content without
            appropriate permission.
          </li>
          <li>Respect applicable laws while using the website.</li>
        </ul>
      </>
    ),
  },
  {
    title: "4. Intellectual Property",
    content: (
      <p>
        Unless otherwise stated, content published on Nishal, including
        original articles, educational materials, graphics, logos, games,
        website design, and other original materials, may be protected by
        applicable intellectual property and copyright laws.
      </p>
    ),
  },
  {
    title: "5. Accuracy of Information",
    content: (
      <>
        <p>
          We make reasonable efforts to provide useful and understandable
          educational content. However, we do not guarantee that all
          information on the website will always be complete, current, or
          error-free.
        </p>

        <p className="mt-4">
          If you notice incorrect or outdated information, you may contact us
          so that we can review it.
        </p>
      </>
    ),
  },
  {
    title: "6. External Links",
    content: (
      <p>
        Nishal may contain links to third-party websites or resources. These
        links may be provided for additional information or convenience. We are
        not responsible for the content, availability, policies, or practices
        of external websites.
      </p>
    ),
  },
  {
    title: "7. Limitation of Liability",
    content: (
      <p>
        To the extent permitted by applicable law, Nishal and its operators
        shall not be responsible for losses or damages arising from the use of
        the website or reliance on information provided through the website.
      </p>
    ),
  },
  {
    title: "8. Changes to the Website",
    content: (
      <p>
        We may update, modify, add, remove, or discontinue parts of the website
        or its content from time to time. Changes may be made without prior
        notice when appropriate.
      </p>
    ),
  },
  {
    title: "9. Changes to These Terms",
    content: (
      <p>
        These Terms & Conditions may be updated periodically. When changes are
        made, the revised version will be published on this page together with
        an updated revision date.
      </p>
    ),
  },
  {
    title: "10. Governing Law",
    content: (
      <p>
        These Terms & Conditions are intended to be governed by the applicable
        laws of India. Any legal matters will be subject to the jurisdiction of
        the appropriate courts as determined under applicable law.
      </p>
    ),
  },
  {
    title: "11. Contact Us",
    content: (
      <>
        <p>
          If you have questions regarding these Terms & Conditions, please
          contact us through our Contact page or by email.
        </p>

        <p className="mt-4">
          <strong className="font-semibold text-slate-900">
            Email:
          </strong>{" "}
          <a
            href="mailto:support@nishal.org"
            className="font-semibold text-blue-600 transition-colors hover:text-blue-700"
          >
            support@nishal.org
          </a>
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <MainLayout>
      <div>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-blue-50/70 to-white py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                <FileCheck size={16} aria-hidden="true" />
                Legal Information
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Terms &amp; Conditions
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                These Terms &amp; Conditions govern your access to and use of
                the Nishal website, educational resources, learning activities,
                games, and related content.
              </p>

              <p className="mt-5 text-sm text-slate-500">
                Last Updated: {lastUpdated}
              </p>
            </div>
          </div>
        </section>

        {/* Terms Content */}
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
            </div>

            {/* Responsible Use */}
            <div className="mt-16 rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-10">
              <h2 className="text-2xl font-bold text-slate-900">
                Fair &amp; Responsible Use
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Our goal is to provide a useful, reliable, and respectful
                educational experience. Please use Nishal responsibly and
                respect the content, website, and other users.
              </p>
            </div>

            {/* Contact CTA */}
            <div className="mt-10 rounded-3xl bg-slate-900 px-6 py-12 text-center sm:px-10">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Have a question about these terms?
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
                If you need clarification about these Terms &amp; Conditions,
                you can contact Nishal.
              </p>

              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                Contact Us
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>

            {/* Last Updated */}
            <p className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500">
              Last updated: {lastUpdated}
            </p>
          </article>
        </section>
      </div>
    </MainLayout>
  );
}