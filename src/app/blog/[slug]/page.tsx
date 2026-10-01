import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";

import { MainLayout } from "@/components/layout";
import MDXRenderer from "@/components/mdx/MDXRenderer";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

/* =========================================================
   STATIC PARAMS
========================================================= */

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

/* =========================================================
   SEO METADATA
========================================================= */

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  const canonicalUrl = `https://nishal.org/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title: post.title,
      description: post.description,
      url: canonicalUrl,
      siteName: "Nishal",
      type: "article",
      publishedTime: post.date,
      authors: post.author ? [post.author] : undefined,
      images: post.image
        ? [
            {
              url: post.image,
              alt: post.title,
            },
          ]
        : undefined,
    },

    twitter: {
      card: post.image ? "summary_large_image" : "summary",
      title: post.title,
      description: post.description,
      images: post.image ? [post.image] : undefined,
    },
  };
}

/* =========================================================
   PAGE
========================================================= */

export default async function BlogPostPage({
  params,
}: Props) {
  const { slug } = await params;

  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <MainLayout>
      <main className="relative min-h-screen overflow-hidden bg-slate-50">
        {/* =====================================================
            BACKGROUND DECORATION
        ===================================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-80 h-96 w-96 rounded-full bg-violet-100/50 blur-3xl"
        />

        {/* =====================================================
            ARTICLE
        ===================================================== */}

        <article className="relative mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
          {/* =================================================
              BREADCRUMB
          ================================================= */}

          <nav
            aria-label="Breadcrumb"
            className="mb-6 text-sm text-slate-500 sm:mb-8"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-blue-600"
                >
                  Home
                </Link>
              </li>

              <li aria-hidden="true">/</li>

              <li>
                <Link
                  href="/blog"
                  className="transition-colors hover:text-blue-600"
                >
                  Blog
                </Link>
              </li>

              <li aria-hidden="true">/</li>

              <li
                aria-current="page"
                className="max-w-[220px] truncate font-medium text-slate-700 sm:max-w-md"
              >
                {post.title}
              </li>
            </ol>
          </nav>

          {/* =================================================
              BACK TO BLOG
          ================================================= */}

          <Link
            href="/blog"
            className="
              group
              mb-8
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
              hover:border-blue-200
              hover:text-blue-700
              hover:shadow-md
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
              focus:ring-offset-2
              sm:mb-10
            "
          >
            <ArrowLeft
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />

            બધા લેખો
          </Link>

          {/* =================================================
              ARTICLE HEADER
          ================================================= */}

          <header className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            {/* Decorative shapes */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-50"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-20 h-44 w-44 rounded-full bg-violet-50"
            />

            <div className="relative">
              {/* Category */}

              {post.category && (
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 sm:text-sm">
                  <BookOpen size={15} aria-hidden="true" />
                  {post.category}
                </span>
              )}

              {/* Title */}

              <h1 className="mt-5 max-w-4xl text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                {post.title}
              </h1>

              {/* Description */}

              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
                {post.description}
              </p>

              {/* Meta */}

              <div className="mt-7 flex flex-wrap gap-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 sm:text-sm">
                  <span aria-hidden="true">📅</span>
                  <span>{post.date}</span>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 sm:text-sm">
                  <span aria-hidden="true">⏱</span>
                  <span>{post.readingTime}</span>
                </div>

                {post.author && (
                  <div className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700 sm:text-sm">
                    <span aria-hidden="true">✍️</span>
                    <span>{post.author}</span>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* =================================================
              ARTICLE CONTENT
          ================================================= */}

          <section
            aria-label="Article content"
            className="
              mt-6
              rounded-3xl
              border
              border-slate-200
              bg-white
              p-6
              shadow-sm
              sm:mt-8
              sm:p-8
              lg:p-10
            "
          >
            <div
              className="
                prose
                prose-slate
                max-w-none
                prose-headings:font-black
                prose-headings:text-slate-900
                prose-p:text-slate-600
                prose-p:leading-8
                prose-a:font-semibold
                prose-a:text-blue-600
                prose-a:no-underline
                hover:prose-a:underline
                prose-strong:text-slate-900
                prose-li:text-slate-600
              "
            >
              <MDXRenderer source={post.content} />
            </div>
          </section>

          {/* =================================================
              ARTICLE FOOTER
          ================================================= */}

          <div className="mt-8 border-t border-slate-200 pt-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/blog"
                className="
                  group
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  px-5
                  py-3
                  text-sm
                  font-bold
                  text-slate-700
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:border-blue-200
                  hover:text-blue-700
                  hover:shadow-md
                  focus:outline-none
                  focus:ring-2
                  focus:ring-blue-500
                  focus:ring-offset-2
                "
              >
                <ArrowLeft
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />

                Blog પર પાછા જાઓ
              </Link>

              <Link
                href="/learning"
                className="
                  group
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  rounded-2xl
                  bg-blue-600
                  px-5
                  py-3
                  text-sm
                  font-bold
                  text-white
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:bg-blue-700
                  hover:shadow-md
                  focus:outline-none
                  focus:ring-2
                  focus:ring-blue-500
                  focus:ring-offset-2
                "
              >
                Learning Activities
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </article>
      </main>
    </MainLayout>
  );
}