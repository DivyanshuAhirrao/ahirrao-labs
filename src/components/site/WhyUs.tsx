import { Award, Cpu, Eye, Target } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const POINTS = [
  { icon: Award, title: "Senior expertise", text: "Your project is led by senior engineers and strategists — never handed off to juniors you've never met." },
  { icon: Cpu, title: "Modern technology", text: "Battle-tested, modern stacks chosen for speed, security and long-term maintainability." },
  { icon: Eye, title: "Radical transparency", text: "Fixed scopes, clear milestones, weekly updates and shared project boards. No surprise invoices." },
  { icon: Target, title: "Business-first execution", text: "We measure success in revenue, leads and hours saved — not in features shipped." },
];

export function WhyUs() {
  return (
    <section id="why" className="relative border-y border-border bg-card/40 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Why Ahirrao Labs" title="Engineering rigour." accent="Consultancy clarity." intro="Founded by Divyanshu Ahirrao, Ahirrao Labs combines deep engineering with commercial thinking so every line of code serves your growth." />
        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="h-full">
              <div className="h-full bg-background p-8 transition-colors duration-300 hover:bg-card">
                <p.icon className="size-6 text-primary" aria-hidden />
                <h3 className="mt-6 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
