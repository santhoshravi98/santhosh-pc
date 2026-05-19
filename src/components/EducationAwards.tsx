import { awards, education } from "@/lib/site";

export function EducationAwards() {
  return (
    <section className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-5xl px-5 py-20 grid md:grid-cols-2 gap-10">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-accent">
            Education
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight">
            {education.school}
          </h2>
          <p className="mt-2 text-muted">{education.degree}</p>
          <p className="mt-1 text-sm text-subtle font-mono">
            {education.period} · {education.location}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-accent">
            Awards
          </p>
          <ul className="mt-4 space-y-5">
            {awards.map((a) => (
              <li key={a.title} className="border-l-2 border-accent/40 pl-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold tracking-tight">{a.title}</h3>
                  <span className="text-xs text-muted font-mono">
                    {a.year}
                  </span>
                </div>
                <p className="text-sm text-muted mt-1">
                  {a.org} — {a.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
