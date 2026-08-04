import AnimatedSection from "@/components/AnimatedSection";
import OrganicShape from "@/components/OrganicShape";
import SkillPill from "@/components/SkillPill";
import { education, leadership, personalInfo, skills } from "@/lib/data";

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      <OrganicShape color="walnut" size={460} className="absolute -right-40 top-0" />

      <section className="relative px-6 pt-16 pb-12 sm:pt-24">
        <div className="mx-auto max-w-4xl">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest text-gold">About</p>
            <h1 className="mt-2 font-serif text-4xl text-foreground sm:text-5xl">
              A bit about {personalInfo.name.split(" ")[0]}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-muted">
              {personalInfo.tagline} I care about building software that actually gets used on the
              floor — not just in a demo — and I like pairing that with modern AI tooling to make
              teams faster without adding complexity.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <AnimatedSection className="rounded-2xl border border-border bg-background-alt p-8">
            <p className="text-sm uppercase tracking-widest text-gold">Education</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground">{education.school}</h2>
            <p className="mt-1 text-foreground-muted">{education.location}</p>
            <div className="mt-5 grid gap-3 text-sm text-foreground-muted sm:grid-cols-2">
              <p>
                <span className="text-foreground">Degree:</span> {education.degree}
              </p>
              <p>
                <span className="text-foreground">Standing:</span> {education.standing}
              </p>
              <p>
                <span className="text-foreground">GPA:</span> {education.gpa}
              </p>
              <p>
                <span className="text-foreground">Graduation:</span> {education.graduation}
              </p>
              <p>
                <span className="text-foreground">Concentration:</span> {education.concentration}
              </p>
              <p>
                <span className="text-foreground">Minor:</span> {education.minor}
              </p>
            </div>
            <p className="mt-5 text-sm text-gold-bright">{education.deansList}</p>
            <p className="mt-1 text-sm text-green">{education.availability}</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest text-gold">Skills</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground sm:text-3xl">Languages & Tools</h2>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="mt-6">
            <p className="mb-3 text-xs uppercase tracking-widest text-foreground-dim">Languages</p>
            <div className="flex flex-wrap gap-2">
              {skills.languages.map((s) => (
                <SkillPill key={s} label={s} />
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.16} className="mt-8">
            <p className="mb-3 text-xs uppercase tracking-widest text-foreground-dim">Tools & Skills</p>
            <div className="flex flex-wrap gap-2">
              {skills.tools.map((s) => (
                <SkillPill key={s} label={s} />
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.22} className="mt-8">
            <p className="mb-3 text-xs uppercase tracking-widest text-foreground-dim">Certifications</p>
            <div className="flex flex-wrap gap-2">
              {skills.certifications.map((s) => (
                <SkillPill key={s} label={s} />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative px-6 py-12 pb-24">
        <div className="mx-auto max-w-4xl">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest text-gold">Leadership</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground sm:text-3xl">Beyond the Code</h2>
          </AnimatedSection>

          <div className="mt-8 space-y-6">
            {leadership.map((entry, i) => (
              <AnimatedSection
                key={entry.org}
                delay={i * 0.08}
                className="rounded-2xl border border-border bg-background-alt p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl text-foreground">{entry.org}</h3>
                  <span className="text-sm text-gold">{entry.dateRange}</span>
                </div>
                <p className="mt-1 text-sm text-foreground-muted">
                  {entry.role} · {entry.location}
                </p>
                <ul className="mt-4 space-y-2">
                  {entry.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-sm leading-relaxed text-foreground-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-walnut" />
                      {b}
                    </li>
                  ))}
                </ul>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
