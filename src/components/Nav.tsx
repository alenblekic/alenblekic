import { useEffect, useState } from "react";

const links = [
  { href: "#om-mig", label: "Om mig" },
  { href: "#kompetenser", label: "Kompetenser" },
  { href: "#projekt", label: "Projekt" },
  { href: "#utbildning", label: "Utbildning" },
  { href: "#kompetensutveckling", label: "Kompetensutveckling" },
  { href: "#kontakt", label: "Kontakt" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled ? "glass-nav" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-display text-sm tracking-tight">
          <span className="inline-block h-2 w-2 rounded-full bg-foreground/80" />
          <span className="font-semibold">Alen Blekic</span>
        </a>

        <ul className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/Alen_Blekic_CV.pdf"
          download
          className="hidden md:inline-flex items-center rounded-full border border-border bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground transition hover:border-foreground/30"
        >
          Ladda ner CV
        </a>

        <button
          aria-label="Meny"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-border"
        >
          <span className="sr-only">Öppna meny</span>
          <div className="space-y-1.5">
            <span className="block h-px w-4 bg-foreground" />
            <span className="block h-px w-4 bg-foreground" />
          </div>
        </button>
      </nav>

      {open && (
        <div className="md:hidden glass-nav border-t border-border">
          <ul className="mx-auto max-w-6xl px-6 py-4 space-y-3 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-1 text-muted-foreground hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/Alen_Blekic_CV.pdf"
                download
                className="inline-flex w-full justify-center rounded-full border border-border bg-surface-elevated px-4 py-2 text-xs font-medium"
              >
                Ladda ner CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
