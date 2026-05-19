import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-5xl px-5 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-muted">
        <div>
          © {new Date().getFullYear()} {site.name}. Built in {" "}
          {site.location.split(",")[0]}.
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={`mailto:${site.email}`}
            className="hover:text-foreground"
          >
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
