import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <Container>
      <div className="py-12 sm:py-14">
        <div className="rounded-3xl border border-supa-gold/30 bg-white/60 p-6 shadow-sm sm:p-10">
          <h1 className="font-serif text-3xl tracking-wide text-zinc-900">
            ไม่พบหน้านี้
          </h1>
          <p className="pt-3 text-sm leading-7 text-zinc-700">
            ลองกลับไปที่หน้าแรก
          </p>
          <div className="pt-6">
            <Link
              href="/"
              className="inline-flex items-center rounded-full bg-supa-blue px-5 py-2 text-xs tracking-[0.22em] text-white shadow-sm transition hover:bg-supa-blue/90"
            >
              GO HOME
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}
