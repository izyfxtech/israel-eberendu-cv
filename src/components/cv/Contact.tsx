import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/data/cv";
import { Section } from "./Section";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="text-base leading-relaxed text-foreground/85">
            The quickest way to reach me is email. I'm open to internships, junior roles and
            freelance work.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li>
              <a
                className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                href={`mailto:${profile.email}`}
              >
                <Mail aria-hidden="true" className="size-4" /> {profile.email}
              </a>
            </li>
            {profile.phone ? (
              <li>
                <a
                  className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                >
                  <Phone aria-hidden="true" className="size-4" /> {profile.phone}
                </a>
              </li>
            ) : null}
            <li>
              <a
                className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                href={profile.links.linkedin}
                rel="noreferrer"
                target="_blank"
              >
                <LinkedinIcon aria-hidden="true" className="size-4" /> LinkedIn
              </a>
            </li>
            <li>
              <a
                className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                href={profile.links.github}
                rel="noreferrer"
                target="_blank"
              >
                <GithubIcon aria-hidden="true" className="size-4" /> GitHub
              </a>
            </li>
          </ul>
        </div>

        <form
          className="no-print space-y-4 rounded-xl border border-border bg-card p-5"
          onSubmit={(e) => {
            e.preventDefault();
            const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
            window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
              `Message from ${form.name || "your CV site"}`,
            )}&body=${body}`;
            setSent(true);
          }}
        >
          <div>
            <label className="text-sm font-medium" htmlFor="contact-name">
              Name
            </label>
            <input
              id="contact-name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="text-sm font-medium" htmlFor="contact-email">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label className="text-sm font-medium" htmlFor="contact-message">
              Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground"
              placeholder="What would you like to talk about?"
            />
          </div>
          <button
            type="submit"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Send message
          </button>
          <p aria-live="polite" className="text-xs text-muted-foreground">
            {sent
              ? "Your email client should now be open with the message ready to send."
              : "Opens in your email client — no data is stored."}
          </p>
        </form>
      </div>
    </Section>
  );
}
