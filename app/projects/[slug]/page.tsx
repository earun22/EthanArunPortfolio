import Link from "next/link";
import { notFound } from "next/navigation";
import AnimatedSection from "@/components/AnimatedSection";
import OrganicShape from "@/components/OrganicShape";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="relative overflow-hidden">
      <OrganicShape color="walnut" size={440} className="absolute -right-40 top-0" />

      <section className="relative px-6 pt-16 pb-12 sm:pt-24">
        <div className="mx-auto max-w-3xl">
          <AnimatedSection>
            <Link href="/projects" className="text-sm text-foreground-dim hover:text-gold-bright">
              ← Back to Projects
            </Link>
            <p className="mt-6 text-sm uppercase tracking-widest text-gold">{project.tagline}</p>
            <h1 className="mt-2 font-serif text-4xl text-foreground sm:text-5xl">{project.name}</h1>
            <p className="mt-3 text-sm text-foreground-dim">
              {project.dateRange} · {project.status}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-foreground-muted">{project.description}</p>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border-strong px-3 py-1 text-xs text-foreground-dim"
              >
                {tech}
              </span>
            ))}
          </AnimatedSection>

          <AnimatedSection delay={0.16} className="mt-10">
            <div className="flex aspect-video items-center justify-center rounded-2xl border border-border bg-gradient-to-br from-walnut-deep/40 via-background-elevated to-green-deep/30">
              <span className="font-serif text-2xl italic text-foreground-dim">Screenshot coming soon</span>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.22} className="mt-10">
            <h2 className="font-serif text-2xl text-foreground">Highlights</h2>
            <ul className="mt-4 space-y-3">
              {project.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-foreground-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {bullet}
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection delay={0.28} className="mt-10 flex flex-wrap gap-4">
            {project.links.map((link) =>
              link.url ? (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-gold px-6 py-3 text-sm font-medium text-background transition-all duration-200 hover:bg-gold-bright active:scale-[0.97] active:duration-100"
                >
                  {link.label}
                </a>
              ) : (
                <span
                  key={link.label}
                  className="rounded-full border border-border-strong px-6 py-3 text-sm font-medium text-foreground-dim"
                >
                  {link.label} — coming soon
                </span>
              )
            )}
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
