import AnimatedSection from "@/components/AnimatedSection";
import OrganicShape from "@/components/OrganicShape";
import { personalInfo } from "@/lib/data";

const links = [
  {
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    label: "LinkedIn",
    value: personalInfo.linkedinLabel,
    href: personalInfo.linkedin,
  },
  {
    label: "Resume",
    value: "Download PDF",
    href: personalInfo.resumeUrl,
  },
];

export default function ContactPage() {
  return (
    <div className="relative flex min-h-[70vh] items-center overflow-hidden px-6 py-24">
      <OrganicShape color="gold" size={520} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative mx-auto max-w-2xl text-center">
        <AnimatedSection>
          <p className="text-sm uppercase tracking-widest text-gold">Get in Touch</p>
          <h1 className="mt-2 font-serif text-4xl text-foreground sm:text-5xl">Let&apos;s Talk</h1>
          <p className="mt-6 text-lg leading-relaxed text-foreground-muted">
            Looking for full-time opportunities starting January 2027. Reach out — I&apos;d love to
            hear from you.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mt-12 flex flex-col items-center gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex w-full max-w-sm items-center justify-between rounded-full border border-border-strong px-6 py-4 text-sm transition-all duration-200 hover:border-gold/50 active:scale-[0.98] active:duration-100"
            >
              <span className="text-foreground-dim">{link.label}</span>
              <span className="text-foreground transition-colors duration-200 group-hover:text-gold-bright">
                {link.value}
              </span>
            </a>
          ))}
        </AnimatedSection>

        <AnimatedSection delay={0.18} className="mt-8 text-sm text-foreground-dim">
          {personalInfo.location}
        </AnimatedSection>
      </div>
    </div>
  );
}
