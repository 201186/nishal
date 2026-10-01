import type { ComponentPropsWithoutRef } from "react";

export const mdxComponents = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => (
    <h1
      className="mt-10 mb-6 text-4xl font-bold tracking-tight"
      {...props}
    />
  ),

  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="mt-10 mb-5 text-3xl font-semibold"
      {...props}
    />
  ),

  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="mt-8 mb-4 text-2xl font-semibold"
      {...props}
    />
  ),

  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p
      className="mb-6 text-lg leading-8"
      {...props}
    />
  ),

  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="mb-6 ml-6 list-disc space-y-2"
      {...props}
    />
  ),

  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="mb-6 ml-6 list-decimal space-y-2"
      {...props}
    />
  ),

  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li {...props} />
  ),

  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-6 border-l-4 border-blue-500 pl-4 italic"
      {...props}
    />
  ),

  img: (props: ComponentPropsWithoutRef<"img">) => (
    <img
      className="my-8 rounded-xl"
      alt={props.alt ?? ""}
      {...props}
    />
  ),

  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a
      className="text-blue-600 underline"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),

  table: (props: ComponentPropsWithoutRef<"table">) => (
    <table
      className="my-8 w-full border-collapse"
      {...props}
    />
  ),

  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th
      className="border bg-gray-100 px-4 py-2"
      {...props}
    />
  ),

  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td
      className="border px-4 py-2"
      {...props}
    />
  ),

  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      className="rounded bg-gray-100 px-1 py-0.5"
      {...props}
    />
  ),

  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre
      className="my-8 overflow-x-auto rounded-xl bg-slate-900 p-5 text-white"
      {...props}
    />
  ),
};