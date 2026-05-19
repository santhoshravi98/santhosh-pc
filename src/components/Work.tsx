import { projects } from "@/lib/site";

export function Work() {
  return (
    <section
      id="work"
      className="border-y border-border bg-card/30"
    >
      <div className="mx-auto max-w-5xl px-5 py-24">
        <p className="text-xs uppercase tracking-[0.18em] text-accent">
          Selected work
        </p>
        <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight max-w-3xl">
          A few of the things I&apos;m proud of.
        </h2>
        <p className="mt-3 text-muted text-lg max-w-2xl">
          Most of my work lives behind enterprise login walls — these
          summaries are what I can talk about publicly.
        </p>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {projects.map((p) => (
            <article
              key={p.title}
              className="rounded-2xl border border-border bg-background/60 p-6 flex flex-col"
            >
              <span className="inline-flex w-fit rounded-full border border-border bg-card/60 text-[11px] font-medium uppercase tracking-wider px-2.5 py-1 text-muted">
                {p.tag}
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight leading-snug">
                {p.title}
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">{p.body}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-foreground/85">
                    <span className="mt-2 inline-block h-1 w-1 rounded-full bg-accent flex-none" />
                    <span className="leading-snug">{h}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
