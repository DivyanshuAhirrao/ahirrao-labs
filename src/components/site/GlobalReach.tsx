import { Globe2 } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const REGIONS = [
  { r: "United States", tz: "EST / PST overlap" },
  { r: "United Kingdom", tz: "GMT / BST" },
  { r: "Canada", tz: "EST / PST overlap" },
  { r: "Australia", tz: "AEST mornings" },
  { r: "Europe", tz: "CET business hours" },
  { r: "India & Asia", tz: "IST / SGT" },
];

export function GlobalReach() {
  return (
    <section className="py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Global clientele" title="Remote-first." accent="Borderless by design." intro="We work with startups and established businesses across time zones, with overlapping hours, multi-currency invoicing (USD, GBP, EUR, AUD, CAD, INR) and NDA-first engagements." />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {REGIONS.map((x, i) => (
            <Reveal key={x.r} delay={i * 60}>
              <div className="glass flex items-center gap-4 rounded-2xl border border-border p-5 transition-colors hover:border-primary/40">
                <Globe2 className="size-5 shrink-0 text-primary" aria-hidden />
                <div className="min-w-0">
                  <p className="truncate font-medium">{x.r}</p>
                  <p className="truncate text-xs text-muted-foreground">{x.tz}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
