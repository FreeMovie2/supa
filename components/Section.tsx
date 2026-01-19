import type { ReactNode } from "react";

export default function Section({
  title,
  description,
  children
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="py-12 sm:py-14">
      <div className="space-y-5">
        <div className="space-y-2">
          <h2 className="font-serif text-2xl tracking-wide text-zinc-900 sm:text-3xl">
            {title}
          </h2>
          {description ? (
            <p className="max-w-2xl text-sm leading-7 text-zinc-600">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
