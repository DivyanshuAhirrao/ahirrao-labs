import { ArrowRight, ArrowDown } from "lucide-react";

const STATS = [
  { k: "4", v: "Core service lines" },
  { k: "24h", v: "Proposal turnaround" },
  { k: "6+", v: "Regions served" },
  { k: "100%", v: "Code & IP ownership" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 md:pt-48 md:pb-32">
      <div aria-hidden className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
      <div aria-hidden className="animate-float-slow absolute left-1/2 top-10 -z-0 size-[38rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl px-5 text-center md:px-8">
        <div className="animate-fade-up">
          <span className="glass inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary shadow-glow" /> Now accepting projects for 2027 · Worldwide
          </span>
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "100ms" }}>
          <h1 className="mx-auto mt-8 max-w-5xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-gradient sm:text-6xl md:text-7xl lg:text-8xl">
            Build, automate and scale <span className="font-display font-normal italic text-gradient-primary">with intent.</span>
          </h1>
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "200ms" }}>
          <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            Ahirrao Labs is a technology consultancy for ambitious businesses. We replace slow websites, manual workflows and fragile data with
            high-performance software, automation and growth systems that pay for themselves.
          </p>
        </div>
        <div style={{ animationDelay: "300ms" }} className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#contact" className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03] sm:w-auto">
            Book a Free Consultation <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#services" className="glass inline-flex w-full items-center justify-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-medium transition-colors hover:bg-secondary sm:w-auto">
            Explore Services <ArrowDown className="size-4" />
          </a>
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "400ms" }}>
          <dl className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.v} className="bg-background p-6">
                <dt className="sr-only">{s.v}</dt>
                <dd className="text-3xl font-semibold tracking-tight">{s.k}</dd>
                <dd className="mt-1 text-xs text-muted-foreground">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
