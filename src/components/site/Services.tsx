import { Code2, Workflow, Database, TrendingUp, Check } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const SERVICES = [
  {
    icon: Code2,
    title: "Website Design & Full-Stack Development",
    problem: "Your website looks dated, loads slowly and doesn't convert.",
    items: ["Premium UI/UX & brand-aligned design", "React / Next.js / TanStack web apps", "E-commerce, portals & SaaS MVPs", "Core Web Vitals & accessibility"],
    outcome: "A fast, credible site that turns visitors into leads.",
  },
  {
    icon: Workflow,
    title: "Technical Consultancy & Process Automation",
    problem: "Your team loses hours to repetitive, manual work.",
    items: ["Tech stack audits & roadmaps", "Workflow & CRM automation", "AI assistants & API integrations", "Internal dashboards & tools"],
    outcome: "Fewer manual hours, fewer errors, faster operations.",
  },
  {
    icon: Database,
    title: "Database Architecture & Cloud Solutions",
    problem: "Your data is scattered, slow or one outage away from loss.",
    items: ["Schema design & migrations", "PostgreSQL, Supabase & cloud setup", "Backups, security & access control", "Performance tuning & monitoring"],
    outcome: "Secure, scalable data you can actually rely on.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing, Branding & SEO",
    problem: "Great product, but nobody is finding you online.",
    items: ["Brand identity & positioning", "Technical & content SEO", "Performance marketing & analytics", "Conversion rate optimisation"],
    outcome: "Predictable traffic, qualified leads and measurable ROI.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Services" title="Four disciplines." accent="One accountable partner." intro="Engage us for a single service or a complete digital transformation. Every engagement is scoped around a business outcome, not hours." />
        <div className="grid gap-5 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 md:p-10">
                <div aria-hidden className="absolute -right-24 -top-24 size-64 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <div className="mb-6 inline-flex size-12 items-center justify-center rounded-2xl border border-border bg-secondary text-primary">
                    <s.icon className="size-5" aria-hidden />
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground"><span className="text-foreground/80">The problem: </span>{s.problem}</p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden /> {it}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-8 border-t border-border pt-5 text-sm font-medium">
                    <span className="text-primary">Outcome →</span> {s.outcome}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
