import Link from "next/link";
import type { Project } from "@/lib/data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block overflow-hidden rounded-2xl border border-border bg-background-alt p-6 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_20px_60px_-20px_rgba(201,162,74,0.25)] active:translate-y-0 active:duration-100 sm:p-8"
    >
      <div className="mb-6 flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-walnut-deep/40 via-background-elevated to-green-deep/30">
        <span className="font-serif text-2xl italic text-foreground-dim">{project.name}</span>
      </div>
      <p className="text-xs uppercase tracking-widest text-gold">{project.tagline}</p>
      <h3 className="mt-2 font-serif text-2xl text-foreground transition-colors duration-200 group-hover:text-gold-bright">
        {project.name}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-border-strong px-3 py-1 text-xs text-foreground-dim"
          >
            {tech}
          </span>
        ))}
      </div>
    </Link>
  );
}
