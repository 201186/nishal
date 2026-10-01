import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MessageSquare,
  Sparkles,
} from "lucide-react";

import { MainLayout } from "@/components/layout";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Nishal for questions, feedback, suggestions, or information about our educational platform and resources.",
};

const contactOptions = [
  {
    title: "General Support",
    description:
      "For questions about Nishal, our educational content, learning activities, games, or website.",
    email: "support@nishal.org",
    icon: Mail,
  },
  {
    title: "Feedback & Suggestions",
    description:
      "Have an idea, suggestion, or found something that could be improved? We would like to hear from you.",
    email: "support@nishal.org",
    icon: MessageSquare,
  },
  {
    title: "Business & Partnerships",
    description:
      "For business-related inquiries and potential collaboration opportunities.",
    email: "business@nishal.org",
    icon: Sparkles,
  },
];

const faqs = [
  {
    question: "Can I report an error on the website?",
    answer:
      "Yes. If you find incorrect information, a broken page, or another issue, please contact us by email with the relevant details.",
  },
  {
    question: "Can I share feedback about Nishal?",
    answer:
      "Yes. Feedback and suggestions are welcome and can help us improve the website and its educational experience.",
  },
  {
    question: "What can I contact Nishal about?",
    answer:
      "You can contact us about website-related questions, educational content, learning activities, educational games, feedback, suggestions, or business inquiries.",
  },
];

export default function ContactPage() {
  return (
    <MainLayout>
      <div>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-blue-50/70 to-white py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                <Mail size={16} aria-hidden="true" />
                Contact Nishal
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                We&apos;d Love to
                <span className="text-gradient"> Hear From You</span>
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                Have a question, suggestion, or feedback about Nishal?
                Get in touch with us and let us know how we can improve
                your experience.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Options */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                Get in Touch
              </span>

              <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                How can we help?
              </h2>

              <p className="mt-5 text-lg leading-8 text-slate-600">
                Choose the most relevant option below and contact us by email.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {contactOptions.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <Icon size={23} aria-hidden="true" />
                    </div>

                    <h2 className="mt-6 text-xl font-bold text-slate-900">
                      {item.title}
                    </h2>

                    <p className="mt-3 leading-7 text-slate-600">
                      {item.description}
                    </p>

                    <a
                      href={`mailto:${item.email}`}
                      className="mt-6 inline-flex break-all font-semibold text-blue-600 transition-colors hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                      {item.email}
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Email Contact */}
        <section className="bg-slate-50 py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10 lg:p-12">
              <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                  <Mail size={30} aria-hidden="true" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                    Contact us by email
                  </h2>

                  <p className="mt-3 max-w-2xl leading-7 text-slate-600">
                    For questions, feedback, website issues, or other
                    inquiries, send us an email with the details of your
                    request.
                  </p>

                  <a
                    href="mailto:support@nishal.org"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    Email Support
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <div className="text-center">
              <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                ❓ Frequently Asked Questions
              </span>

              <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Common questions
              </h2>
            </div>

            <div className="mt-12 space-y-5">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
                >
                  <h3 className="text-lg font-bold text-slate-900">
                    {faq.question}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="pb-20 lg:pb-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="rounded-3xl bg-slate-900 px-6 py-14 text-center sm:px-10 lg:px-16">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Explore Nishal
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                Explore learning activities, educational games, articles,
                and educational content for standards 1 to 8.
              </p>

              <Link
                href="/"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                Explore Nishal
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}