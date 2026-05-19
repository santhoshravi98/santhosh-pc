import { stack } from "@/lib/site";

export function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-5xl px-5 py-24">
      <p className="text-xs uppercase tracking-[0.18em] text-accent">
        Stack
      </p>
      <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight max-w-3xl">
        Tools I reach for.
      </h2>
      <p className="mt-3 text-muted text-lg max-w-2xl">
        Boring where it earns its place, modern where it pays off. I pick the
        stack that ships, not the one that&apos;s trending.
      </p>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {Object.entries(stack).map(([group, items]) => (
          <div
            key={group}
            className="rounded-2xl border border-border bg-card/50 p-6"
          >
            <h3 className="text-xs uppercase tracking-[0.18em] text-muted">
              {group}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {items.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-foreground/90"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
