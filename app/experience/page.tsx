import AnimatedSection from "@/components/AnimatedSection";
import OrganicShape from "@/components/OrganicShape";
import TimelineItem from "@/components/TimelineItem";
import { experience } from "@/lib/data";

export default function ExperiencePage() {
  return (
    <div className="relative overflow-hidden">
      <OrganicShape color="green" size={440} className="absolute -left-40 top-10" />

      <section className="relative px-6 pt-16 pb-12 sm:pt-24">
        <div className="mx-auto max-w-4xl">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest text-gold">Experience</p>
            <h1 className="mt-2 font-serif text-4xl text-foreground sm:text-5xl">
              Co-op Rotations & Roles
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-muted">
              Over two years of co-op rotations across manufacturing software, hardware
              applications, and design systems — shipping tools that real engineers and operators
              use every day.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative px-6 pb-24">
        <div className="mx-auto max-w-3xl space-y-10">
          {experience.map((entry, i) => (
            <AnimatedSection key={entry.company} delay={i * 0.1}>
              <TimelineItem entry={entry} isLast={i === experience.length - 1} />
            </AnimatedSection>
          ))}
        </div>
      </section>
    </div>
  );
}
