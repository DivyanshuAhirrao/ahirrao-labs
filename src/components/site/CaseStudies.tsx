import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const CASES = [
  { tag: "E-commerce · UK", title: "Headless storefront rebuild", metric: "+00%", label: "conversion rate" },
  { tag: "SaaS · USA", title: "Operations automation suite", metric: "00 hrs", label: "saved per week" },
  { tag: "Healthcare · India", title: "Cloud data platform migration", metric: "00×", label: "faster queries" },
];

export function CaseStudies() {
  return (
    <section id="work" className="py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Featured work" title="Outcomes," accent="not just output." intro="Case studies are being prepared. The cards below are placeholders showing how results will be presented." />
        <div className="grid gap-5 lg:grid-cols-3">
          {CASES.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-dashed border-border bg-card">
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary bg-grid">
                  <div aria-hidden className="absolute inset-0 bg-linear-to-br from-primary/25 via-transparent to-transparent transition-transform duration-700 group-hover:scale-110" />
                  <span className="absolute left-4 top-4 rounded-full border border-border bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Placeholder</span>
                  <div className="absolute bottom-5 left-6">
                    <p className="text-5xl font-semibold tracking-tight text-gradient">{c.metric}</p>
                    <p className="text-sm text-muted-foreground">{c.label}</p>
                  </div>
                </div>
                <div className="flex flex-1 items-end justify-between gap-4 p-6">
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-widest text-primary">{c.tag}</p>
                    <h3 className="mt-2 text-lg font-semibold">{c.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">Sample case study — real project coming soon</p>
                  </div>
                  <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
