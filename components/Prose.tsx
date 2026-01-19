import type { ReactNode } from "react";

export default function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="prose prose-zinc max-w-none prose-headings:font-serif prose-headings:tracking-wide prose-p:leading-8 prose-p:text-zinc-700 prose-strong:text-zinc-900 prose-a:text-supa-blue prose-a:underline-offset-4">
      {children}
    </div>
  );
}
