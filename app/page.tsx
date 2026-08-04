import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import OrganicShape from "@/components/OrganicShape";
import ProjectCard from "@/components/ProjectCard";
import { experience, personalInfo, projects } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden px-6 pt-20 pb-28 sm:pt-28 sm:pb-36">
        <OrganicShape color="gold" size={520} className="absolute -left-40 -top-32" />
        <OrganicShape color="green" size={420} className="absolute -right-32 top-40" />

        <div className="relative mx-auto max-w-4xl">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-[0.2em] text-gold">{personalInfo.title}</p>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] text-foreground text-balance sm:text-6xl md:text-7xl">
              {personalInfo.name}
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.16}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-muted">
              {personalInfo.tagline}
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.24}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="rounded-full bg-gold px-6 py-3 text-sm font-medium text-background transition-all duration-200 hover:bg-gold-bright active:scale-[0.97] active:duration-100"
              >
                View Projects
              </Link>
              <a
                href={personalInfo.resumeUrl}
                className="rounded-full border border-border-strong px-6 py-3 text-sm font-medium text-foreground transition-all duration-200 hover:border-gold/50 hover:text-gold-bright active:scale-[0.97] active:duration-100"
              >
                Download Resume
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="border-t border-border bg-background-alt px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <AnimatedSection className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {[
              { label: "Co-op Rotations", value: "8" },
              { label: "Years of Experience", value: "2+" },
              { label: "GPA", value: "3.66" },
              { label: "Grad Date", value: "Dec '26" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-3xl text-gold-bright sm:text-4xl">{stat.value}</p>
                <p className="mt-2 text-xs uppercase tracking-widest text-foreground-dim">{stat.label}</p>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <AnimatedSection className="mb-12 flex items-end justify-between">
            <div>
              <p className="text-sm uppercase tracking-widest text-gold">Selected Work</p>
              <h2 className="mt-2 font-serif text-3xl text-foreground sm:text-4xl">Featured Projects</h2>
            </div>
            <Link href="/projects" className="hidden text-sm text-foreground-muted hover:text-gold-bright sm:block">
              View all →
            </Link>
          </AnimatedSection>
          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((project, i) => (
              <AnimatedSection key={project.slug} delay={i * 0.1}>
                <ProjectCard project={project} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-background-alt px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest text-gold">Currently</p>
            <h2 className="mt-2 font-serif text-3xl text-foreground sm:text-4xl">{experience[0].role}</h2>
            <p className="mt-3 text-foreground-muted">
              {experience[0].company} · {experience[0].location} · {experience[0].dateRange}
            </p>
            <Link
              href="/experience"
              className="mt-6 inline-block text-sm text-gold hover:text-gold-bright"
            >
              See full experience →
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
