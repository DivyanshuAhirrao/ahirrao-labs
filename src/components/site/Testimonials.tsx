import { Quote } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  return (
    <section className="py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Client voices" title="In their" accent="own words." intro="We only publish verified client feedback. These slots are reserved for real testimonials." />
        <div className="grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((n, i) => (
            <Reveal key={n} delay={i * 80}>
              <figure className="flex h-full flex-col rounded-3xl border border-dashed border-border bg-card p-8">
                <Quote className="size-6 text-primary" aria-hidden />
                <blockquote className="mt-5 flex-1 text-muted-foreground">Placeholder — a verified client testimonial will appear here once published with permission.</blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-border pt-5">
                  <span className="size-10 rounded-full bg-secondary" aria-hidden />
                  <span>
                    <span className="block text-sm font-medium">Client name</span>
                    <span className="block text-xs text-muted-foreground">Role, Company · Country</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
