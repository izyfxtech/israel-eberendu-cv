import { sections } from "@/data/cv";

export function SiteNav() {
  return (
    <nav
      aria-label="Section navigation"
      className="no-print sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur"
    >
      <ul className="mx-auto flex max-w-3xl gap-1 overflow-x-auto px-5 py-2 text-sm md:px-8">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="inline-flex min-h-11 items-center rounded-md px-3 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
