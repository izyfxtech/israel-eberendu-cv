import { BadgeCheck, ExternalLink, Trophy } from "lucide-react";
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
import { Section } from "./Section";

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
      {children}
    </span>
  );
}

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 text-base leading-relaxed text-foreground/85">
          {about.bio.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p>
            <span className="font-semibold text-foreground">Career direction. </span>
            {about.goals}
          </p>
        </div>
        <div className="space-y-6 rounded-xl border border-border bg-card p-5">
          <div>
            <h3 className="section-title">Current status</h3>
            <p className="mt-2 text-sm">{about.academicStatus}</p>
          </div>
          <div>
            <h3 className="section-title">Areas of interest</h3>
            <ul className="mt-2 space-y-1.5 text-sm">
              {about.interests.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-10">
        {experience.map((job) => (
          <li key={`${job.organization}-${job.position}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">
                {job.position} · <span className="font-normal">{job.organization}</span>
              </h3>
              <p className="text-sm text-muted-foreground">
                {job.start} — {job.end}
              </p>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {job.employmentType} · {job.location}
            </p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
              {job.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed font-medium">
              {job.achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {job.stack.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function EducationSection() {
  return (
    <Section id="education" title="Education">
      <ol className="space-y-8">
        {education.map((e) => (
          <li key={e.institution}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">{e.institution}</h3>
              <p className="text-sm text-muted-foreground">
                {e.start} — {e.end}
              </p>
            </div>
            <p className="mt-1 text-sm">
              {e.degree}, {e.field}
            </p>
            {e.expected ? <p className="mt-1 text-sm text-muted-foreground">{e.expected}</p> : null}
            {e.coursework ? (
              <div className="mt-4">
                <h4 className="section-title">Relevant coursework</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {e.coursework.map((c) => (
                    <Chip key={c}>{c}</Chip>
                  ))}
                </div>
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.category} className="rounded-xl border border-border bg-card p-5">
            <h3 className="section-title">{group.category}</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {group.skills.map((s) => (
                <li key={s.name} className="flex items-baseline justify-between gap-3">
                  <span>{s.name}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">{s.level}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function CertificationsSection() {
  return (
    <Section id="certifications" title="Certifications & Achievements">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="section-title">Certifications</h3>
          <ul className="mt-4 space-y-5">
            {certifications.map((c) => (
              <li key={c.name} className="flex gap-3">
                <BadgeCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                <div>
                  <p className="font-medium">{c.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {c.issuer}
                    {c.date ? ` · ${c.date}` : ""}
                  </p>
                  {c.credentialId ? (
                    <p className="text-xs text-muted-foreground">Credential ID: {c.credentialId}</p>
                  ) : null}
                  {c.url ? (
                    <a
                      className="mt-1 inline-flex items-center gap-1 text-sm underline underline-offset-4"
                      href={c.url}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Verify <ExternalLink aria-hidden="true" className="size-3.5" />
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="section-title">Awards & achievements</h3>
          {achievements.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">
              Nothing to add yet — check back later.
            </p>
          ) : null}
          <ul className="mt-4 space-y-5">
            {achievements.map((a) => (
              <li key={a.title} className="flex gap-3">
                <Trophy aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                <div>
                  <p className="font-medium">
                    {a.title}{" "}
                    <span className="text-sm font-normal text-muted-foreground">· {a.year}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">{a.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function ProjectsSection() {
  return (
    <Section id="projects" title="Featured projects">
      <ul className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <li key={p.name} className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-base font-semibold">{p.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
            {p.url ? (
              <a
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4"
                href={p.url}
                rel="noreferrer"
                target="_blank"
              >
                View details <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            ) : null}
          </li>
        ))}
      </ul>
      {profile.links.portfolio ? (
        <a
          className="mt-6 inline-flex text-sm underline underline-offset-4"
          href={profile.links.portfolio}
          rel="noreferrer"
          target="_blank"
        >
          See the full portfolio
        </a>
      ) : null}
    </Section>
  );
}
