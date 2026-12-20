import { Reveal } from "./Reveal";

export function SectionHeading({ eyebrow, title, accent, intro }: { eyebrow: string; title: string; accent?: string; intro?: string }) {
  return (
    <Reveal className="mx-auto mb-14 max-w-3xl text-center md:mb-20">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-primary">{eyebrow}</p>
      <h2 className="text-balance text-4xl font-semibold tracking-tight text-gradient md:text-5xl lg:text-6xl">
        {title} {accent && <span className="font-display font-normal italic text-gradient-primary">{accent}</span>}
      </h2>
      {intro && <p className="mx-auto mt-5 max-w-2xl text-pretty text-base text-muted-foreground md:text-lg">{intro}</p>}
    </Reveal>
  );
}
