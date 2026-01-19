import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

export type MdxFrontmatter = {
  title?: string;
  description?: string;
};

const CONTENT_DIR = path.join(process.cwd(), "content");

export async function loadMdx(relativePath: string) {
  const fullPath = path.join(CONTENT_DIR, relativePath);
  const source = await fs.readFile(fullPath, "utf8");
  const { content, data } = matter(source);

  const compiled = await compileMDX({
    source: content,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm]
      }
    }
  });

  return {
    frontmatter: data as MdxFrontmatter,
    content: compiled.content
  };
}

