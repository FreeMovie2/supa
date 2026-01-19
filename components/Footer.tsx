import Container from "@/components/Container";

export default function Footer() {
  return (
    <footer className="border-t bg-white/50 py-12">
      <Container>
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="font-serif text-lg tracking-wide text-zinc-900">SUPA</p>
            <p className="text-xs tracking-[0.22em] text-zinc-500">
              YOUR DAILY SCENT
            </p>
          </div>
          <div className="space-y-2 text-sm text-zinc-600 sm:text-right">
            <p>Instagram / Line / Email</p>
            <p className="text-xs text-zinc-500">
              © {new Date().getFullYear()} SUPA
            </p>
          </div>
        </div>
        <div className="pt-10">
          <div className="h-px bg-gradient-to-r from-transparent via-supa-gold/50 to-transparent" />
        </div>
      </Container>
    </footer>
  );
}
