export default function SkillPill({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-border-strong bg-background-elevated px-4 py-1.5 text-sm text-foreground-muted transition-colors hover:border-gold/50 hover:text-gold-bright">
      {label}
    </span>
  );
}
