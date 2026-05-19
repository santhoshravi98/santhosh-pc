import { site, stats } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute inset-0 glow pointer-events-none" />
      <div className="relative mx-auto max-w-5xl px-5 pt-20 pb-20 sm:pt-28 sm:pb-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-accent" />
          {site.location} · {site.timezone}
        </div>

        <h1 className="mt-6 text-5xl sm:text-7xl font-semibold tracking-tight leading-[1.02]">
          {site.name}
        </h1>
        <p className="mt-4 text-xl sm:text-2xl text-muted">
          {site.role} at{" "}
          <span className="text-foreground">{site.company}</span>{" "}
          <span className="text-subtle">({site.companyNote})</span>
        </p>

        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-foreground/85">
          {site.tagline} I&apos;ve spent the last{" "}
          <span className="text-accent font-medium">seven years</span> building
          B2B platforms end-to-end — architecting backends, untangling data
          pipelines, hardening systems for scale, and mentoring the teams that
          ship them.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href={site.mailtoHref}
            className="inline-flex items-center gap-2 rounded-full bg-accent text-[#1a0d3a] text-sm font-semibold px-5 py-3 hover:bg-accent-strong hover:text-white transition-colors"
          >
            Email me
            <span aria-hidden>→</span>
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 text-sm font-medium px-5 py-3 text-foreground hover:border-accent/60 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={site.resumeHref}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 text-sm font-medium px-5 py-3 text-foreground hover:border-accent/60 transition-colors"
          >
            Download resume
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 text-sm font-medium px-5 py-3 text-foreground hover:border-accent/60 transition-colors"
          >
            GitHub
          </a>
        </div>

        <dl className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-border bg-card/40 p-4"
            >
              <dt className="text-2xl sm:text-3xl font-semibold tracking-tight">
                {s.value}
              </dt>
              <dd className="mt-1 text-xs text-muted leading-snug">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
