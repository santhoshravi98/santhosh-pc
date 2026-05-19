export function About() {
  return (
    <section
      id="about"
      className="border-y border-border bg-card/30"
    >
      <div className="mx-auto max-w-5xl px-5 py-20">
        <p className="text-xs uppercase tracking-[0.18em] text-accent">
          About
        </p>
        <div className="mt-4 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-5 text-lg leading-relaxed text-foreground/90">
            <p>
              I&apos;m a Lead Software Engineer who likes the unglamorous parts
              of the job — the data model that holds up after a year, the
              service that quietly handles 10x the load it was designed for,
              the deploy that doesn&apos;t page the on-call at 3am.
            </p>
            <p>
              Most of my career has been spent owning B2B products end-to-end —
              architecting backends, designing APIs, building data pipelines,
              and mentoring the engineers around me. I care about writing code
              that&apos;s still maintainable, secure, and reliable years after
              delivery — not just code that works in a demo.
            </p>
            <p>
              Today I lead engineering at{" "}
              <span className="text-accent">ClearDemand</span> (formerly
              BungeeTech), a retail-pricing platform serving enterprise
              customers. Before that I shipped consumer features at Xome and
              picked up a Star Award along the way.
            </p>
          </div>
          <aside className="rounded-2xl border border-border bg-background/60 p-6 h-fit md:sticky md:top-20">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              At a glance
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                ["Role", "Lead Software Engineer"],
                ["Currently", "ClearDemand · Remote"],
                ["Based in", "The Nilgiris, India"],
                ["Languages", "English, Tamil"],
                ["Open to", "Senior / Staff & Lead roles"],
              ].map(([k, v]) => (
                <li key={k} className="flex justify-between gap-4">
                  <span className="text-muted">{k}</span>
                  <span className="text-foreground text-right">{v}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
