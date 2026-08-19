import { Link } from "wouter";
import { Download, Mail, MapPin, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/data/cv";

export function Header() {
  return (
    <header className="pt-14 pb-4 md:pt-20">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-10">
        <div
          aria-hidden="true"
          className="flex size-24 shrink-0 items-center justify-center rounded-2xl bg-primary font-display text-3xl font-semibold text-primary-foreground md:size-28"
        >
          {profile.initials}
        </div>
        <div className="min-w-0">
          <h1 className="text-4xl leading-tight font-semibold tracking-tight md:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-accent md:text-xl">{profile.title}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="size-4" />
            {profile.location}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/85">
            {profile.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Mail aria-hidden="true" className="size-4" /> Get in touch
            </a>
            <Link
              to="/cv"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-card px-5 text-sm font-medium transition-colors hover:bg-secondary"
            >
              <Download aria-hidden="true" className="size-4" /> Download CV
            </Link>
          </div>

          <nav aria-label="Profile links" className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a
              className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
              href={profile.links.github}
              rel="me noreferrer"
              target="_blank"
            >
              <GithubIcon aria-hidden="true" className="size-4" /> GitHub
            </a>
            <a
              className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
              href={profile.links.linkedin}
              rel="me noreferrer"
              target="_blank"
            >
              <LinkedinIcon aria-hidden="true" className="size-4" /> LinkedIn
            </a>
            {profile.links.portfolio ? (
              <a
                className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
                href={profile.links.portfolio}
                rel="noreferrer"
                target="_blank"
              >
                <ExternalLink aria-hidden="true" className="size-4" /> Portfolio
              </a>
            ) : null}
          </nav>
        </div>
      </div>
    </header>
  );
}
