import Link from "next/link";
import Container from "@/components/Container";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/scents", label: "Scents" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/contact", label: "Contact" }
] as const;

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <Container>
        <div className="relative flex h-16 items-center justify-between">
          <Link
            href="/"
            className="group inline-flex items-baseline gap-3 font-serif tracking-wide text-zinc-900"
          >
            <span className="text-base">SUPA</span>
            <span className="hidden text-xs font-sans tracking-[0.25em] text-zinc-500 transition group-hover:text-zinc-700 sm:inline">
              YOUR DAILY SCENT
            </span>
          </Link>
          <nav
            className="flex items-center gap-6 text-xs tracking-[0.22em] text-zinc-600"
            aria-label="Primary"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative py-2 transition hover:text-supa-blue"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-supa-gold/60 to-transparent" />
        </div>
      </Container>
    </header>
  );
}
