import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { MainLayout } from "@/components/layout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Privacy Policy of Nishal to understand how information is handled when you use our educational website and resources.",
};

const lastUpdated = "October 1, 2026";

export default function PrivacyPolicyPage() {
  return (
    <MainLayout>
      <div>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-blue-50/70 to-white py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                <ShieldCheck size={16} aria-hidden="true" />
                Legal Information
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Privacy Policy
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                This Privacy Policy explains how information may be handled
                when you visit and use the Nishal website.
              </p>

              <p className="mt-5 text-sm text-slate-500">
                Last Updated: {lastUpdated}
              </p>
            </div>
          </div>
        </section>

        {/* Policy Content */}
        <section className="py-16 lg:py-20">
          <article className="mx-auto max-w-4xl px-6">
            <div className="space-y-12 text-[17px] leading-8 text-slate-600">
              {/* 1 */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  1. Introduction
                </h2>

                <p className="mt-5">
                  Nishal is an educational platform that provides learning
                  activities, educational games, educational articles, and
                  other educational resources for students.
                </p>

                <p className="mt-4">
                  We respect your privacy and aim to be transparent about how
                  information may be handled when you use our website.
                </p>
              </section>

              {/* 2 */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  2. Information We May Receive
                </h2>

                <p className="mt-5">
                  Depending on how you use the website, information may be
                  received through normal website operation or when you
                  voluntarily contact us.
                </p>

                <ul className="mt-5 list-disc space-y-3 pl-6">
                  <li>
                    Information you voluntarily provide when contacting us by
                    email.
                  </li>
                  <li>
                    Basic technical information that may be transmitted by your
                    browser or device when accessing a website.
                  </li>
                  <li>
                    Information that may be collected by third-party services
                    used on the website, where applicable.
                  </li>
                </ul>
              </section>

              {/* 3 */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  3. How Information May Be Used
                </h2>

                <p className="mt-5">
                  Information received through the website may be used for
                  purposes such as:
                </p>

                <ul className="mt-5 list-disc space-y-3 pl-6">
                  <li>Responding to questions and support requests.</li>
                  <li>Maintaining and improving the website.</li>
                  <li>Understanding and improving the user experience.</li>
                  <li>Maintaining website security and reliability.</li>
                </ul>
              </section>

              {/* 4 */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  4. Cookies and Similar Technologies
                </h2>

                <p className="mt-5">
                  Nishal or third-party services used on the website may use
                  cookies or similar technologies where necessary for website
                  functionality, advertising, measurement, or other supported
                  purposes.
                </p>

                <p className="mt-4">
                  Your browser may provide controls that allow you to manage
                  or restrict cookies. Disabling certain cookies may affect
                  some website functionality or third-party services.
                </p>
              </section>

              {/* 5 */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  5. Advertising
                </h2>

                <p className="mt-5">
                  Nishal may display advertisements through third-party
                  advertising services such as Google AdSense.
                </p>

                <p className="mt-4">
                  Advertising providers may use cookies or similar technologies
                  to provide, measure, and improve advertisements in accordance
                  with their own policies and applicable requirements.
                </p>

                <p className="mt-4">
                  Information about how Google handles data for advertising can
                  be found in Google&apos;s applicable privacy documentation.
                </p>
              </section>

              {/* 6 */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  6. Third-Party Services and Links
                </h2>

                <p className="mt-5">
                  Nishal may use or link to third-party services. These
                  services may have their own privacy policies and terms.
                </p>

                <p className="mt-4">
                  We are not responsible for the privacy practices or content
                  of third-party websites and services. We encourage users to
                  review the applicable policies of those services.
                </p>
              </section>

              {/* 7 */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  7. Children&apos;s Privacy
                </h2>

                <p className="mt-5">
                  Nishal provides educational content intended for students,
                  including resources organized for standards 1 to 8.
                </p>

                <p className="mt-4">
                  We do not intentionally request children to provide personal
                  information through the website. If you believe that a child
                  has provided personal information to us, please contact us so
                  that the matter can be reviewed.
                </p>
              </section>

              {/* 8 */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  8. Data Security
                </h2>

                <p className="mt-5">
                  We take reasonable measures to help protect information
                  handled through the website. However, no method of
                  transmission or storage over the internet can be guaranteed
                  to be completely secure.
                </p>
              </section>

              {/* 9 */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  9. Your Choices
                </h2>

                <p className="mt-5">
                  You may choose not to provide information when contacting us.
                  You may also use the privacy and cookie controls available in
                  your browser or through applicable third-party services.
                </p>
              </section>

              {/* 10 */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  10. Changes to This Privacy Policy
                </h2>

                <p className="mt-5">
                  We may update this Privacy Policy from time to time to
                  reflect changes to the website, services, or applicable
                  requirements.
                </p>

                <p className="mt-4">
                  When changes are made, the updated version will be published
                  on this page together with a revised &quot;Last Updated&quot;
                  date.
                </p>
              </section>

              {/* 11 */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  11. Contact Us
                </h2>

                <p className="mt-5">
                  If you have questions about this Privacy Policy or the way
                  information is handled on Nishal, you can contact us.
                </p>

                <p className="mt-4">
                  <strong className="font-semibold text-slate-900">
                    Email:
                  </strong>{" "}
                  <a
                    href="mailto:support@nishal.org"
                    className="font-semibold text-blue-600 hover:text-blue-700"
                  >
                    support@nishal.org
                  </a>
                </p>
              </section>
            </div>

            {/* Contact CTA */}
            <div className="mt-16 rounded-3xl bg-slate-50 p-8 sm:p-10">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Have a privacy-related question?
                  </h2>

                  <p className="mt-2 leading-7 text-slate-600">
                    Contact us if you have any questions about this policy.
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Contact Us
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </section>
      </div>
    </MainLayout>
  );
}