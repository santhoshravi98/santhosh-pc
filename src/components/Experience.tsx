import { roles } from "@/lib/site";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-5 py-24">
      <p className="text-xs uppercase tracking-[0.18em] text-accent">
        Experience
      </p>
      <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
        Seven years of shipping production software.
      </h2>
      <p className="mt-3 text-muted text-lg max-w-2xl">
        Every role on this list ran for over a year and shipped to real
        customers. The work compounds.
      </p>

      <ol className="mt-14 relative pl-8 md:pl-12">
        <span
          aria-hidden
          className="timeline-rail absolute left-2 md:left-4 top-2 bottom-2 w-px"
        />
        {roles.map((r) => (
          <li key={`${r.company}-${r.period}`} className="relative pb-12 last:pb-0">
            <span
              aria-hidden
              className="absolute -left-[1.55rem] md:-left-[2.05rem] top-1 h-3 w-3 rounded-full bg-accent ring-4 ring-background"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-xl font-semibold tracking-tight">
                {r.title}{" "}
                <span className="text-muted font-normal">· {r.company}</span>
              </h3>
              <span className="text-sm text-muted font-mono">
                {r.period}
              </span>
            </div>
            <p className="mt-1 text-sm text-subtle">{r.location}</p>
            <ul className="mt-4 space-y-2">
              {r.bullets.map((b) => (
                <li key={b} className="flex gap-3 text-foreground/90">
                  <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-accent/70 flex-none" />
                  <span className="leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
