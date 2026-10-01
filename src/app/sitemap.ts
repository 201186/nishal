import type { MetadataRoute } from "next";

import { getAllPosts } from "@/lib/posts";
import { learningData } from "@/sections/learning/data/learningData";
import { gameData } from "@/data/games/game-data";
import { subjectsByStandard } from "@/sections/home/Subjects/data";

const BASE_URL = "https://nishal.org";

export default function sitemap(): MetadataRoute.Sitemap {
  // =========================================
  // MAIN / STATIC PAGES
  // =========================================

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/learning`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/games`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/disclaimer`,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];

  // =========================================
  // STANDARD PAGES
  //
  // /standard/1
  // /standard/1/gujarati
  // /standard/1/mathematics
  // ...
  // =========================================

  const standardPages: MetadataRoute.Sitemap = Object.entries(
    subjectsByStandard
  ).flatMap(([standard, subjects]) => {
    const standardNumber = Number(standard);

    const standardPage: MetadataRoute.Sitemap = [
      {
        url: `${BASE_URL}/standard/${standardNumber}`,
        changeFrequency: "weekly",
        priority: 0.8,
      },
    ];

    const subjectPages: MetadataRoute.Sitemap = subjects.map(
      (subject) => ({
        url: `${BASE_URL}/standard/${standardNumber}/${subject.id}`,
        changeFrequency: "weekly",
        priority: 0.7,
      })
    );

    return [...standardPage, ...subjectPages];
  });

  // =========================================
  // LEARNING STANDARD + SUBJECT PAGES
  //
  // Only actual learningData routes are used.
  // =========================================

  const learningIndexPages: MetadataRoute.Sitemap =
    learningData.flatMap((standard) => {
      const standardPage = {
        url: `${BASE_URL}/learning/${standard.id}`,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      };

      const subjectPages = standard.subjects.map((subject) => ({
        url: `${BASE_URL}/learning/${standard.id}/${subject.id}`,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }));

      return [standardPage, ...subjectPages];
    });

  // =========================================
  // LEARNING ACTIVITY PAGES
  //
  // Only actual activities are included.
  // =========================================

  const learningActivityPages: MetadataRoute.Sitemap =
    learningData.flatMap((standard) =>
      standard.subjects.flatMap((subject) =>
        subject.activities.map((activity) => ({
          url: `${BASE_URL}/learning/${standard.id}/${subject.id}/${activity.id}`,
          changeFrequency: "monthly" as const,
          priority: 0.7,
        }))
      )
    );

  // =========================================
  // GAME STANDARD + SUBJECT PAGES
  //
  // Only subjects that currently contain
  // at least one active game are included.
  // =========================================

  const gameIndexPages: MetadataRoute.Sitemap =
    gameData.flatMap((standard) => {
      const activeSubjects = standard.subjects.filter((subject) =>
        subject.games.some((game) => game.isActive)
      );

      if (activeSubjects.length === 0) {
        return [];
      }

      const standardPage = {
        url: `${BASE_URL}/games/${standard.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      };

      const subjectPages = activeSubjects.map((subject) => ({
        url: `${BASE_URL}/games/${standard.slug}/${subject.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }));

      return [standardPage, ...subjectPages];
    });

  // =========================================
  // GAME DETAIL PAGES
  //
  // Only active games are included.
  // =========================================

  const gamePages: MetadataRoute.Sitemap =
    gameData.flatMap((standard) =>
      standard.subjects.flatMap((subject) =>
        subject.games
          .filter((game) => game.isActive)
          .map((game) => ({
            url: `${BASE_URL}/games/${standard.slug}/${subject.slug}/${game.slug}`,
            changeFrequency: "monthly" as const,
            priority: 0.7,
          }))
      )
    );

  // =========================================
  // BLOG PAGES
  // =========================================

  const blogPages: MetadataRoute.Sitemap = getAllPosts().map(
    (post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: post.updated || post.date
        ? new Date(post.updated || post.date)
        : undefined,
      changeFrequency: "monthly",
      priority: 0.6,
    })
  );

  // =========================================
  // FINAL SITEMAP
  // =========================================

  return [
    ...staticPages,
    ...standardPages,
    ...learningIndexPages,
    ...learningActivityPages,
    ...gameIndexPages,
    ...gamePages,
    ...blogPages,
  ];
}