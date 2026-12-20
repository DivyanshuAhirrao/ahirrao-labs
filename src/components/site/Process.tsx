import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const STEPS = [
  { n: "01", t: "Discover", d: "We map your goals, users, bottlenecks and constraints in a free consultation." },
  { n: "02", t: "Strategize", d: "A fixed-scope proposal with architecture, timeline, milestones and price." },
  { n: "03", t: "Build", d: "Agile sprints with weekly demos, so you see progress — not promises." },
  { n: "04", t: "Launch", d: "Rigorous QA, performance tuning and a smooth, zero-drama go-live." },
  { n: "05", t: "Scale", d: "Ongoing optimisation, support and growth once real users arrive." },
];

export function Process() {
  return (
    <section id="process" className="border-y border-border bg-card/40 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Process" title="A clear path" accent="from idea to impact." />
        <ol className="relative grid gap-5 md:grid-cols-5">
          <div aria-hidden className="absolute left-0 right-0 top-7 hidden h-px bg-linear-to-r from-transparent via-primary/50 to-transparent md:block" />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 90}>
              <li className="relative list-none">
                <span className="relative z-10 flex size-14 items-center justify-center rounded-full border border-border bg-background font-mono text-sm text-primary shadow-glow">{s.n}</span>
                <h3 className="mt-6 text-xl font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
