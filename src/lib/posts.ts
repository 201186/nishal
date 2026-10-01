import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

const postsDirectory = path.join(process.cwd(), "src/posts");

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  image?: string;
  author?: string;
  category?: string;
  subject?: string;
  standard?: string;
  tags?: string[];
  featured?: boolean;
  content: string;
  readingTime: string;
}

export function getAllPosts(): BlogPost[] {
  const fileNames = fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".mdx"));

  const posts = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.mdx$/, "");

    const fullPath = path.join(postsDirectory, fileName);

    const fileContents = fs.readFileSync(fullPath, "utf8");

    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title ?? "",
      description: data.description ?? "",
      date: data.date ?? "",
      updated: data.updated ?? "",
      image: data.image ?? "",
      author: data.author ?? "Nishal Team",
      category: data.category ?? "",
      subject: data.subject ?? "",
      standard: data.standard ?? "",
      tags: data.tags ?? [],
      featured: data.featured ?? false,
      content,
      readingTime: readingTime(content).text,
    };
  });

  return posts.sort(
    (a, b) =>
      new Date(b.date).getTime() -
      new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | null {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");

  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title ?? "",
    description: data.description ?? "",
    date: data.date ?? "",
    updated: data.updated ?? "",
    image: data.image ?? "",
    author: data.author ?? "Nishal Team",
    category: data.category ?? "",
    subject: data.subject ?? "",
    standard: data.standard ?? "",
    tags: data.tags ?? [],
    featured: data.featured ?? false,
    content,
    readingTime: readingTime(content).text,
  };
}

export function getFeaturedPosts() {
  return getAllPosts().filter((post) => post.featured);
}

export function getRelatedPosts(
  currentSlug: string,
  category?: string,
  limit = 3
) {
  return getAllPosts()
    .filter(
      (post) =>
        post.slug !== currentSlug &&
        post.category === category
    )
    .slice(0, limit);
}