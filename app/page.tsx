import Link from "next/link";
import Container from "@/components/Container";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ScentCard from "@/components/ScentCard";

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

export default function HomePage() {
  return (
    <>
      <Hero />

      <Container>
        <div className="rounded-3xl border border-supa-gold/30 bg-white/60 shadow-sm">
          <div className="px-6 sm:px-10">
            <div className="divide-y divide-zinc-200/60">
              <Section
                title="What is SUPA"
                description="SUPA คือแบรนด์น้ำหอมที่ออกแบบมาให้เป็น “กลิ่นประจำตัว” มากกว่าน้ำหอมแฟชั่น"
              >
                <div className="max-w-2xl space-y-2 text-sm leading-7 text-zinc-700">
                  <p>เราเชื่อว่ากลิ่นที่ดี ไม่จำเป็นต้องดัง</p>
                  <p>แต่ควรอยู่กับชีวิตประจำวันได้อย่างเป็นธรรมชาติ</p>
                </div>
              </Section>

              <Section
                title="Scents"
                description="3 กลิ่นที่ตั้งใจออกแบบให้ “อยู่กับคุณได้ทุกวัน”"
              >
                <div className="grid gap-4 sm:grid-cols-3">
                  {scents.map((scent) => (
                    <ScentCard key={scent.href} {...scent} />
                  ))}
                </div>
                <div className="pt-6">
                  <Link
                    href="/scents"
                    className="inline-flex items-center rounded-full border border-supa-gold/60 bg-white/70 px-5 py-2 text-xs tracking-[0.22em] text-supa-blue shadow-sm transition hover:bg-white hover:border-supa-gold"
                  >
                    VIEW ALL SCENTS
                  </Link>
                </div>
              </Section>

              <Section
                title="Philosophy"
                description="ทำไมต้อง daily scent และทำไมความ subtle ถึงสำคัญ"
              >
                <div className="max-w-2xl space-y-2 text-sm leading-7 text-zinc-700">
                  <p>
                    กลิ่นที่เราใช้ทุกวัน คือกลิ่นที่คนจดจำเราได้ดีที่สุด
                  </p>
                  <p>ความนิ่งและความเบา มักอยู่ได้นานกว่า</p>
                </div>
                <div className="pt-6">
                  <Link
                    href="/philosophy"
                    className="inline-flex items-center rounded-full px-5 py-2 text-xs tracking-[0.22em] text-supa-blue transition hover:text-supa-blue/80"
                  >
                    READ PHILOSOPHY
                  </Link>
                </div>
              </Section>

              <Section title="Contact" description="Instagram / Line / Email">
                <div className="max-w-2xl space-y-2 text-sm leading-7 text-zinc-700">
                  <p>SUPA ยังไม่มีหน้าร้านในขณะนี้</p>
                  <p>เรายินดีตอบทุกคำถาม</p>
                </div>
                <div className="pt-6 pb-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center rounded-full bg-supa-blue px-5 py-2 text-xs tracking-[0.22em] text-white shadow-sm transition hover:bg-supa-blue/90"
                  >
                    CONTACT
                  </Link>
                </div>
              </Section>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
