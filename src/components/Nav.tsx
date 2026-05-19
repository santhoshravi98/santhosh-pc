import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border/60">
      <div className="mx-auto max-w-5xl px-5 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="relative inline-flex">
            <span className="pulse-dot relative h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
          <span className="font-semibold tracking-tight">{site.name}</span>
          <span className="hidden sm:inline text-xs text-muted ml-2">
            / {site.role.toLowerCase()}
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm text-muted">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-foreground transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={site.mailtoHref}
          className="inline-flex items-center gap-2 rounded-full bg-accent text-[#1a0d3a] text-sm font-semibold px-4 py-2 hover:bg-accent-strong hover:text-white transition-colors"
        >
          Get in touch
          <span aria-hidden>→</span>
        </a>
      </div>
    </header>
  );
}
