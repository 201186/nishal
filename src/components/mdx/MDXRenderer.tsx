import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "./mdx-components";

interface Props {
  source: string;
}

export default function MDXRenderer({ source }: Props) {
  return (
    <article className="prose prose-lg dark:prose-invert max-w-none">
      <MDXRemote source={source} components={mdxComponents} />
    </article>
  );
}