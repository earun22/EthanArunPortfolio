import AnimatedSection from "@/components/AnimatedSection";
import HobbyCard from "@/components/HobbyCard";
import OrganicShape from "@/components/OrganicShape";
import { hobbies } from "@/lib/data";

export default function HobbiesPage() {
  return (
    <div className="relative overflow-hidden">
      <OrganicShape color="green" size={460} className="absolute -left-40 top-0" />
      <OrganicShape color="gold" size={360} className="absolute -right-32 bottom-0" />

      <section className="relative px-6 pt-16 pb-12 sm:pt-24">
        <div className="mx-auto max-w-4xl">
          <AnimatedSection>
            <p className="text-sm uppercase tracking-widest text-gold">Off the Clock</p>
            <h1 className="mt-2 font-serif text-4xl text-foreground sm:text-5xl">Hobbies & Interests</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-muted">
              Life outside the codebase — the mountains, the gym, the studio, and everything in
              between.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative px-6 pb-24">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hobbies.map((hobby, i) => (
            <AnimatedSection key={hobby.name} delay={(i % 3) * 0.08}>
              <HobbyCard hobby={hobby} />
            </AnimatedSection>
          ))}
        </div>
      </section>
    </div>
  );
}
