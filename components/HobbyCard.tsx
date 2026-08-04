import type { Hobby } from "@/lib/data";

export default function HobbyCard({ hobby }: { hobby: Hobby }) {
  return (
    <div className="group rounded-2xl border border-border bg-background-alt p-6 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-green/40">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-deep/40 transition-transform duration-200 group-hover:scale-110">
        <span className="h-2 w-2 rounded-full bg-green" />
      </div>
      <h3 className="font-serif text-lg text-foreground transition-colors duration-200 group-hover:text-gold-bright">
        {hobby.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{hobby.blurb}</p>
    </div>
  );
}
