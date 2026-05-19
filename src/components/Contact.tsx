import { site } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="absolute inset-0 glow pointer-events-none" />
      <div className="relative mx-auto max-w-3xl px-5 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-accent">
          Get in touch
        </p>
        <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight">
          Let&apos;s talk.
        </h2>
        <p className="mt-4 text-muted text-lg max-w-2xl mx-auto">
          Building something interesting? Hiring for a senior or lead
          engineering role? Want to swap notes on system design or backend
          architecture? I read every message.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={site.mailtoHref}
            className="inline-flex items-center gap-2 rounded-full bg-accent text-[#1a0d3a] text-sm font-semibold px-6 py-3 hover:bg-accent-strong hover:text-white transition-colors"
          >
            {site.email}
            <span aria-hidden>→</span>
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 text-sm font-medium px-6 py-3 hover:border-accent/60 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={site.resumeHref}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 text-sm font-medium px-6 py-3 hover:border-accent/60 transition-colors"
          >
            Download resume
          </a>
        </div>

        <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted">
          <span>{site.location}</span>
          <span className="hidden sm:inline">·</span>
          <span>{site.timezone}</span>
          <span className="hidden sm:inline">·</span>
          <span>English, Tamil</span>
        </div>
      </div>
    </section>
  );
}
