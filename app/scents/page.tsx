import type { Metadata } from "next";
import Container from "@/components/Container";
import ScentCard from "@/components/ScentCard";

export const metadata: Metadata = {
  title: "Scents",
  description: "3 กลิ่นใน MVP: Supa Clean, Supa Calm, Supa Fresh"
};

const scents = [
  {
    title: "Supa Clean",
    description: "Clean. Soft. Familiar.",
    href: "/scents/supa-clean"
  },
  {
    title: "Supa Calm",
    description: "Calm. Quiet. Balanced.",
    href: "/scents/supa-calm"
  },
  {
    title: "Supa Fresh",
    description: "Fresh. Airy. Grown-up.",
    href: "/scents/supa-fresh"
  }
] as const;

export default function ScentsPage() {
  return (
    <Container>
      <div className="py-12 sm:py-14">
        <div className="rounded-3xl border border-supa-gold/30 bg-white/60 p-6 shadow-sm sm:p-10">
          <div className="space-y-2">
            <h1 className="font-serif text-3xl tracking-wide text-zinc-900">
              Scents
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-zinc-600">
              ให้คุณ “รู้สึก” ถึงกลิ่น แม้ยังไม่ได้ดม — แบบ soft ไม่ technical
            </p>
          </div>
          <div className="grid gap-4 pt-10 sm:grid-cols-3">
            {scents.map((scent) => (
              <ScentCard key={scent.href} {...scent} />
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
