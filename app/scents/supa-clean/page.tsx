import type { Metadata } from "next";
import Container from "@/components/Container";
import Prose from "@/components/Prose";
import { loadMdx } from "@/lib/mdx";

export async function generateMetadata(): Promise<Metadata> {
  const { frontmatter } = await loadMdx("scents/supa-clean.mdx");
  return {
    title: frontmatter.title ?? "Supa Clean",
    description: frontmatter.description
  };
}

export default async function SupaCleanPage() {
  const { content, frontmatter } = await loadMdx("scents/supa-clean.mdx");

  return (
    <Container>
      <div className="py-12 sm:py-14">
        <div className="rounded-3xl border border-supa-gold/30 bg-white/60 p-6 shadow-sm sm:p-10">
          <div className="space-y-2">
            <h1 className="font-serif text-3xl tracking-wide text-zinc-900">
              {frontmatter.title ?? "Supa Clean"}
            </h1>
            {frontmatter.description ? (
              <p className="max-w-2xl text-sm leading-7 text-zinc-600">
                {frontmatter.description}
              </p>
            ) : null}
          </div>
          <div className="pt-10">
            <Prose>{content}</Prose>
          </div>
        </div>
      </div>
    </Container>
  );
}
