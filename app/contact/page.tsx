import type { Metadata } from "next";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Contact",
  description: "Instagram / Line / Email"
};

export default function ContactPage() {
  return (
    <Container>
      <div className="py-12 sm:py-14">
        <div className="rounded-3xl border border-supa-gold/30 bg-white/60 p-6 shadow-sm sm:p-10">
          <h1 className="font-serif text-3xl tracking-wide text-zinc-900">
            Contact
          </h1>
          <div className="max-w-2xl space-y-3 pt-8 text-sm leading-7 text-zinc-700">
            <p>SUPA ยังไม่มีหน้าร้านในขณะนี้</p>
            <p>สามารถติดต่อเราได้ทาง</p>
            <p className="text-zinc-900">Instagram / Line / Email</p>
            <p>เรายินดีตอบทุกคำถาม</p>
          </div>
        </div>
      </div>
    </Container>
  );
}
