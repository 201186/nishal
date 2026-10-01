import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Gamepad2,
  GraduationCap,
  Newspaper,
  Sparkles,
} from "lucide-react";

import { MainLayout } from "@/components/layout";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn more about Nishal, an educational platform for students with learning activities, educational games, educational articles, and resources for standards 1 to 8.",
};

const offerings = [
  {
    title: "Learning Activities",
    description:
      "Interactive learning activities designed to help students understand concepts through engaging practice and exploration.",
    href: "/learning",
    icon: BookOpen,
  },
  {
    title: "Educational Games",
    description:
      "Educational games that combine learning and play to make practice more interesting and enjoyable.",
    href: "/games",
    icon: Gamepad2,
  },
  {
    title: "Educational Articles",
    description:
      "Useful educational articles that help students explore learning topics and discover new ideas.",
    href: "/blog",
    icon: Newspaper,
  },
];

const values = [
  {
    title: "Simple Learning",
    description:
      "We aim to present educational content in a simple and student-friendly way.",
  },
  {
    title: "Engaging Experience",
    description:
      "Learning should be interesting, interactive, and enjoyable for students.",
  },
  {
    title: "Useful Content",
    description:
      "We focus on creating and organizing resources that students can actually use while learning.",
  },
  {
    title: "Continuous Improvement",
    description:
      "Nishal is designed to grow with new educational content, activities, and experiences over time.",
  },
];

export default function AboutPage() {
  return (
    <MainLayout>
      <div>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-blue-50/70 to-white py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                <Sparkles size={16} aria-hidden="true" />
                About Nishal
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Making Learning
                <span className="text-gradient"> Simple and Engaging</span>
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                Nishal is an educational platform created to provide students
                with useful learning activities, educational games, and
                educational content in one simple and accessible place.
              </p>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                  <GraduationCap size={17} aria-hidden="true" />
                  About Our Platform
                </div>

                <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  A place to learn, explore and practice
                </h2>

                <p className="mt-6 text-lg leading-8 text-slate-600">
                  Nishal brings together educational activities, games, and
                  useful articles to create a focused learning experience for
                  students.
                </p>

                <p className="mt-4 text-lg leading-8 text-slate-600">
                  The platform is organized around standards 1 to 8, helping
                  students find learning content according to their standard
                  and explore available subjects and resources.
                </p>
              </div>

              <div className="rounded-3xl border border-blue-100 bg-blue-50/70 p-8 sm:p-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                  <BookOpen size={28} aria-hidden="true" />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  Learning with purpose
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  Our goal is to keep the learning experience clear,
                  accessible, and engaging so students can spend more time
                  learning and exploring.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="bg-slate-50 py-20 lg:py-24">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
              🎯 Our Mission
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Support better everyday learning
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Our mission is to make educational content easier to discover and
              more engaging to use. Nishal focuses on giving students a simple
              place where they can learn concepts, practice through activities,
              explore educational games, and read useful articles.
            </p>
          </div>
        </section>

        {/* Vision */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              🌍 Our Vision
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Create a better digital learning experience
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              We envision Nishal as a growing educational platform where
              students can easily find useful content for their standard,
              explore different subjects, and learn through a combination of
              educational resources and interactive experiences.
            </p>
          </div>
        </section>

        {/* What We Offer */}
        <section className="bg-slate-50 py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
                📚 What Nishal Offers
              </span>

              <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Explore learning resources
              </h2>

              <p className="mt-5 text-lg leading-8 text-slate-600">
                Nishal provides different ways for students to learn, practice,
                and explore educational content.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {offerings.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={23} aria-hidden="true" />
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 leading-7 text-slate-600">
                      {item.description}
                    </p>

                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
                      Explore
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Standards */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                  🎓 Standards 1 to 8
                </span>

                <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Find content according to your standard
                </h2>

                <p className="mt-6 text-lg leading-8 text-slate-600">
                  Nishal organizes its learning experience around standards 1
                  to 8. Students can select their standard and explore the
                  subjects and educational content available for it.
                </p>

                <Link
                  href="/"
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Explore Standards
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {Array.from({ length: 8 }, (_, index) => index + 1).map(
                  (standard) => (
                    <Link
                      key={standard}
                      href={`/standard/${standard}`}
                      className="flex min-h-28 items-center justify-center rounded-2xl border border-slate-200 bg-white text-lg font-bold text-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:text-blue-600 hover:shadow-md"
                    >
                      ધોરણ {standard}
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-slate-50 py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
                ❤️ Our Approach
              </span>

              <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                What guides Nishal
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <h3 className="text-xl font-bold text-slate-900">
                    {value.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="rounded-3xl bg-slate-900 px-6 py-14 text-center sm:px-10 lg:px-16">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Start exploring Nishal
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                Choose your standard and discover learning activities,
                educational games, and useful educational content.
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