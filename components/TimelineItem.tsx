import type { ExperienceEntry } from "@/lib/data";

export default function TimelineItem({ entry, isLast }: { entry: ExperienceEntry; isLast?: boolean }) {
  return (
    <div className="relative pl-10">
      <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full border-2 border-gold bg-background" />
      {!isLast && <span className="absolute left-[5px] top-4 h-full w-px bg-border-strong" />}

      <div className="rounded-2xl border border-border bg-background-alt p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-serif text-xl text-foreground sm:text-2xl">{entry.company}</h3>
          <span className="text-sm text-gold">{entry.dateRange}</span>
        </div>
        <p className="mt-1 text-sm text-foreground-muted">
          {entry.role} · {entry.location}
        </p>
        <ul className="mt-4 space-y-2">
          {entry.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-foreground-muted">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-green" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
