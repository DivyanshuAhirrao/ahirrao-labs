import { Check } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { cn } from "@/lib/utils";

const PLANS = [
  { name: "Project-based", for: "Defined scope, fixed price", price: "Fixed quote", features: ["Websites, apps & MVPs", "Milestone-based payments", "Fixed timeline & deliverables", "Post-launch support window"], cta: "Get a project quote", featured: false },
  { name: "Monthly Retainer", for: "Continuous growth partner", price: "Monthly plan", features: ["Dedicated monthly capacity", "Development, SEO & marketing", "Priority support & reporting", "Cancel anytime after 3 months"], cta: "Discuss a retainer", featured: true },
  { name: "Custom Enterprise", for: "Complex, high-stakes systems", price: "Tailored", features: ["Architecture & consultancy", "Automation & cloud at scale", "SLAs, NDAs & compliance", "Dedicated project lead"], cta: "Talk to us", featured: false },
];

export function Pricing() {
  return (
    <section id="pricing" className="border-y border-border bg-card/40 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Engagement models" title="Flexible ways" accent="to work together." intro="Every engagement starts with a free consultation and a transparent, itemised proposal." />
        <div className="grid gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <div className={cn("relative flex h-full flex-col rounded-3xl border p-8 transition-transform duration-500 hover:-translate-y-1", p.featured ? "border-primary/50 bg-card shadow-glow" : "border-border bg-background")}>
                {p.featured && <span className="absolute -top-3 left-8 rounded-full bg-gradient-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Most popular</span>}
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.for}</p>
                <p className="mt-8 text-4xl font-semibold tracking-tight">{p.price}</p>
                <ul className="mt-8 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden /> {f}</li>
                  ))}
                </ul>
                <a href="#contact" className={cn("mt-10 inline-flex justify-center rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.02]", p.featured ? "bg-gradient-primary text-primary-foreground" : "border border-border hover:bg-secondary")}>{p.cta}</a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
