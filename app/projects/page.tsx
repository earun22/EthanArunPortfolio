import AnimatedSection from "@/components/AnimatedSection";
import OrganicShape from "@/components/OrganicShape";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export default function ProjectsPage() {
  return (
    <div className="relative overflow-hidden">
      <OrganicShape color="gold" size={460} className="absolute -right-40 top-0" />

      <section className="relative px-6 pt-16 pb-12 sm:pt-24">
        <div className="mx-auto max-w-4xl">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest text-gold">Projects</p>
            <h1 className="mt-2 font-serif text-4xl text-foreground sm:text-5xl">Things I&apos;ve Built</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-muted">
              A mix of personal projects exploring AI integration, mobile development, and
              browser tooling.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative px-6 pb-24">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <AnimatedSection key={project.slug} delay={i * 0.1}>
              <ProjectCard project={project} />
            </AnimatedSection>
          ))}
        </div>
      </section>
    </div>
  );
}
