import { Link } from "wouter";
import {
  about,
  achievements,
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
} from "@/data/cv";
import { useDocumentHead } from "@/hooks/use-document-head";

function Block({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="border-b border-border pb-1 text-sm font-semibold tracking-[0.16em] uppercase">
        {heading}
      </h2>
      <div className="mt-3 space-y-4">{children}</div>
    </section>
  );
}

export function Cv() {
  useDocumentHead(
    `CV — ${profile.name}`,
    `Printable, downloadable CV for ${profile.name}, ${profile.title}.`,
  );

  return (
    <main className="print-page mx-auto max-w-3xl bg-card px-6 py-10 md:px-10">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link to="/" className="text-sm underline underline-offset-4">
          ← Back to profile
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Download / print PDF
        </button>
      </div>

      <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
      <p className="mt-1 font-medium">{profile.title}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {profile.location} · {profile.email}
        {profile.phone ? ` · ${profile.phone}` : ""} · {profile.links.github} ·{" "}
        {profile.links.linkedin}
      </p>
      <p className="mt-4 text-sm leading-relaxed">{profile.summary}</p>

      <Block heading="Profile">
        {about.bio.map((p) => (
          <p key={p.slice(0, 24)} className="text-sm leading-relaxed">
            {p}
          </p>
        ))}
        <p className="text-sm leading-relaxed">{about.goals}</p>
      </Block>

      <Block heading="Experience">
        {experience.map((job) => (
          <div key={`${job.organization}-${job.position}`}>
            <div className="flex flex-wrap justify-between gap-2">
              <h3 className="text-sm font-semibold">
                {job.position}, {job.organization}
              </h3>
              <p className="text-sm">
                {job.start} — {job.end}
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              {job.employmentType} · {job.location}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {[...job.responsibilities, ...job.achievements].map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p className="mt-1 text-xs text-muted-foreground">Tools: {job.stack.join(", ")}</p>
          </div>
        ))}
      </Block>

      <Block heading="Education">
        {education.map((e) => (
          <div key={e.institution}>
            <div className="flex flex-wrap justify-between gap-2">
              <h3 className="text-sm font-semibold">{e.institution}</h3>
              <p className="text-sm">
                {e.start} — {e.end}
              </p>
            </div>
            <p className="text-sm">
              {e.degree}, {e.field}
              {e.expected ? ` · ${e.expected}` : ""}
            </p>
            {e.coursework ? (
              <p className="mt-1 text-xs text-muted-foreground">
                Coursework: {e.coursework.join(", ")}
              </p>
            ) : null}
          </div>
        ))}
      </Block>

      <Block heading="Skills">
        <ul className="space-y-1 text-sm">
          {skills.map((g) => (
            <li key={g.category}>
              <span className="font-semibold">{g.category}: </span>
              {g.skills.map((s) => `${s.name} (${s.level})`).join(", ")}
            </li>
          ))}
        </ul>
      </Block>

      <Block heading="Certifications">
        <ul className="space-y-1 text-sm">
          {certifications.map((c) => (
            <li key={c.name}>
              {c.name} — {c.issuer}
              {c.date ? `, ${c.date}` : ""}
              {c.credentialId ? ` · ID ${c.credentialId}` : ""}
            </li>
          ))}
        </ul>
      </Block>

      {achievements.length > 0 ? (
        <Block heading="Achievements">
          <ul className="space-y-1 text-sm">
            {achievements.map((a) => (
              <li key={a.title}>
                {a.title} ({a.year}) — {a.detail}
              </li>
            ))}
          </ul>
        </Block>
      ) : null}

      <Block heading="Selected projects">
        <ul className="space-y-1 text-sm">
          {projects.map((p) => (
            <li key={p.name}>
              <span className="font-semibold">{p.name}</span> — {p.description} ({p.tech.join(", ")}
              )
            </li>
          ))}
        </ul>
      </Block>
    </main>
  );
}
