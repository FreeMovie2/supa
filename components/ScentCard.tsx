import Link from "next/link";

export default function ScentCard({
  title,
  description,
  href
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-3xl border bg-white/70 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-supa-gold/50 hover:bg-white hover:shadow-[0_1px_0_rgba(24,24,27,0.05),0_18px_50px_rgba(24,24,27,0.10)]"
    >
      <div className="space-y-3">
        <p className="text-[11px] tracking-[0.3em] text-supa-gold">SCENT</p>
        <div className="space-y-2">
          <h3 className="font-serif text-lg tracking-wide text-zinc-900">
            {title}
          </h3>
          <p className="text-sm leading-7 text-zinc-600">{description}</p>
        </div>
        <div className="flex items-center justify-between pt-1 text-sm">
          <span className="text-zinc-600 transition group-hover:text-zinc-900">
            ดูรายละเอียด
          </span>
          <span className="text-supa-gold/70 transition group-hover:text-supa-gold">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
