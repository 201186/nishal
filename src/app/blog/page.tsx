import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRight, BookOpen, Sparkles } from "lucide-react";

import { MainLayout } from "@/components/layout";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read educational articles, learning tips, and useful information for students on Nishal.",
};

const cardStyles = [
  {
    card: "bg-blue-50",
    badge: "bg-blue-100 text-blue-700",
    iconBg: "bg-blue-100",
    accent: "text-blue-600",
    border: "hover:border-blue-300",
    icon: "📘",
  },
  {
    card: "bg-emerald-50",
    badge: "bg-emerald-100 text-emerald-700",
    iconBg: "bg-emerald-100",
    accent: "text-emerald-600",
    border: "hover:border-emerald-300",
    icon: "🌱",
  },
  {
    card: "bg-violet-50",
    badge: "bg-violet-100 text-violet-700",
    iconBg: "bg-violet-100",
    accent: "text-violet-600",
    border: "hover:border-violet-300",
    icon: "📚",
  },
  {
    card: "bg-amber-50",
    badge: "bg-amber-100 text-amber-700",
    iconBg: "bg-amber-100",
    accent: "text-amber-600",
    border: "hover:border-amber-300",
    icon: "💡",
  },
  {
    card: "bg-rose-50",
    badge: "bg-rose-100 text-rose-700",
    iconBg: "bg-rose-100",
    accent: "text-rose-600",
    border: "hover:border-rose-300",
    icon: "✏️",
  },
  {
    card: "bg-cyan-50",
    badge: "bg-cyan-100 text-cyan-700",
    iconBg: "bg-cyan-100",
    accent: "text-cyan-600",
    border: "hover:border-cyan-300",
    icon: "🔬",
  },
];

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <MainLayout>
      <main className="relative min-h-screen overflow-hidden bg-slate-50">
        {/* Background decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-72 h-96 w-96 rounded-full bg-violet-100/50 blur-3xl"
        />

        {/* Hero */}
        <section className="relative py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 shadow-sm sm:text-sm">
                <BookOpen size={16} aria-hidden="true" />
                Nishal Blog
              </div>

              <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                શીખવા માટેની ઉપયોગી
                <span className="block text-blue-600">
                  માહિતી અને માર્ગદર્શન
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Educational articles, learning tips અને શીખવા માટેની
                ઉપયોગી માહિતી એક જ જગ્યાએ.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <div className="rounded-2xl border border-blue-100 bg-white px-5 py-3 shadow-sm">
                  <p className="text-xs font-semibold text-slate-500">
                    Articles
                  </p>

                  <p className="mt-1 text-xl font-black text-blue-600">
                    {posts.length}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-100 bg-white px-5 py-3 shadow-sm">
                  <p className="text-xs font-semibold text-slate-500">
                    Learning
                  </p>

                  <p className="mt-1 text-sm font-black text-emerald-600">
                    For Students
                  </p>
                </div>

                <div className="rounded-2xl border border-violet-100 bg-white px-5 py-3 shadow-sm">
                  <p className="text-xs font-semibold text-slate-500">
                    Content
                  </p>

                  <p className="mt-1 text-sm font-black text-violet-600">
                    Educational
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Articles */}
        <section className="relative pb-20 sm:pb-24 lg:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Section heading */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1.5 text-xs font-bold text-violet-700">
                  <Sparkles size={14} aria-hidden="true" />
                  Latest Articles
                </span>

                <h2 className="mt-3 text-2xl font-black text-slate-900 sm:text-3xl">
                  લેટેસ્ટ આર્ટિકલ
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
                  શીખવા અને ઉપયોગી માહિતી માટેના નવા લેખો.
                </p>
              </div>

              <span className="inline-flex w-fit rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-600 shadow-sm">
                {posts.length} Articles
              </span>
            </div>

            {/* Empty state */}
            {posts.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm sm:p-14">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-4xl">
                  📝
                </div>

                <h2 className="mt-5 text-xl font-black text-slate-900 sm:text-2xl">
                  લેખો ટૂંક સમયમાં ઉમેરવામાં આવશે
                </h2>

                <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
                  નિશાળ Blog પર ટૂંક સમયમાં નવા શૈક્ષણિક લેખો અને
                  ઉપયોગી માહિતી ઉપલબ્ધ થશે.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post, index) => {
                  const style = cardStyles[index % cardStyles.length];

                  return (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="group block h-full"
                    >
                      <article
                        className={`
                          relative flex h-full min-h-[340px] flex-col
                          overflow-hidden rounded-3xl border
                          border-slate-200 ${style.card}
                          p-5 shadow-sm
                          transition-all duration-300
                          hover:-translate-y-1 hover:shadow-xl
                          ${style.border}
                          sm:p-6
                        `}
                      >
                        {/* Decorative shapes */}
                        <div
                          aria-hidden="true"
                          className="
                            pointer-events-none absolute -right-10 -top-10
                            h-28 w-28 rounded-full bg-white/60
                            transition-transform duration-500
                            group-hover:scale-[1.6]
                          "
                        />

                        <div
                          aria-hidden="true"
                          className="
                            pointer-events-none absolute -bottom-12 -left-10
                            h-24 w-24 rounded-full bg-white/40
                          "
                        />

                        <div className="relative flex h-full flex-col">
                          {/* Icon + Category */}
                          <div className="flex items-center justify-between gap-3">
                            <div
                              className={`
                                flex h-14 w-14 shrink-0 items-center
                                justify-center rounded-2xl
                                ${style.iconBg}
                                text-3xl shadow-sm
                                transition-all duration-300
                                group-hover:scale-110
                                group-hover:rotate-3
                              `}
                            >
                              {style.icon}
                            </div>

                            {post.category && (
                              <span
                                className={`
                                  max-w-[65%] truncate rounded-full
                                  px-3 py-1.5 text-xs font-bold
                                  ${style.badge}
                                `}
                              >
                                {post.category}
                              </span>
                            )}
                          </div>

                          {/* Content */}
                          <div className="mt-6">
                            <h3 className="text-xl font-black leading-tight text-slate-900 sm:text-2xl">
                              {post.title}
                            </h3>

                            <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600 sm:text-base">
                              {post.description}
                            </p>
                          </div>

                          {/* Bottom */}
                          <div className="mt-auto pt-6">
                            <div className="mb-4 h-px bg-white/70" />

                            <div className="flex items-end justify-between gap-4">
                              <div className="flex min-w-0 flex-col gap-1">
                                <span className="text-xs font-semibold text-slate-500">
                                  Published
                                </span>

                                <span className="truncate text-sm font-bold text-slate-700">
                                  {post.date}
                                </span>
                              </div>

                              <div className="flex shrink-0 items-center gap-2">
                                <span className="text-xs font-semibold text-slate-500">
                                  {post.readingTime}
                                </span>

                                <span
                                  aria-hidden="true"
                                  className={`
                                    flex h-9 w-9 items-center
                                    justify-center rounded-full
                                    bg-white font-bold shadow-sm
                                    transition-all duration-300
                                    group-hover:translate-x-1
                                    ${style.accent}
                                  `}
                                >
                                  <ArrowRight size={17} />
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Bottom CTA */}
        {posts.length > 0 && (
          <section className="relative pb-20 lg:pb-24">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <div className="rounded-3xl bg-slate-900 px-6 py-12 text-center sm:px-10 lg:px-16">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <BookOpen size={26} aria-hidden="true" />
                </div>

                <h2 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
                  વધુ શૈક્ષણિક સામગ્રી શોધો
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                  Nishal પર તમારા ધોરણ માટે Learning Activities અને
                  Educational Games પણ explore કરો.
                </p>

                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/learning"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900"
                  >
                    Learning
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>

                  <Link
                    href="/games"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-6 py-3 font-semibold text-white transition-colors hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900"
                  >
                    Games
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </MainLayout>
  );
}