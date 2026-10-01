import Link from "next/link";
import Image from "next/image";
import { Blog } from "@/types/blog";

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className="group overflow-hidden rounded-xl border bg-white transition hover:shadow-lg"
    >
      <div className="relative aspect-[16/9]">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-5">
        <p className="mb-2 text-sm text-gray-500">
          {blog.date}
        </p>

        <h2 className="mb-3 text-xl font-bold line-clamp-2">
          {blog.title}
        </h2>

        <p className="line-clamp-3 text-gray-600">
          {blog.description}
        </p>
      </div>
    </Link>
  );
}