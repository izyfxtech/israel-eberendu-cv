import { useEffect } from "react";
import { Header } from "@/components/cv/Header";
import { SiteNav } from "@/components/cv/SiteNav";
import {
  About,
  CertificationsSection,
  EducationSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
} from "@/components/cv/Sections";
import { Contact } from "@/components/cv/Contact";
import { profile } from "@/data/cv";
import { useDocumentHead } from "@/hooks/use-document-head";

export function Home() {
  useDocumentHead(`${profile.name} — ${profile.title}`, profile.summary.slice(0, 155));

  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.title,
      description: profile.summary,
      email: `mailto:${profile.email}`,
      address: { "@type": "PostalAddress", addressLocality: profile.location },
      url: profile.links.portfolio ?? profile.links.github,
      sameAs: [profile.links.github, profile.links.linkedin, profile.links.portfolio].filter(
        Boolean,
      ),
    });
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="no-print sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className="mx-auto max-w-3xl px-5 pb-20 md:px-8">
        <Header />
        <About />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <CertificationsSection />
        <ProjectsSection />
        <Contact />
      </main>
      <footer className="border-t border-border py-8">
        <p className="mx-auto max-w-3xl px-5 text-sm text-muted-foreground md:px-8">
          © {new Date().getFullYear()} {profile.name}. Built as a living CV.
        </p>
      </footer>
    </div>
  );
}
