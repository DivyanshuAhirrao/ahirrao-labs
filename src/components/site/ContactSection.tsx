import { useState, type FormEvent, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Mail, MessageCircle, CalendarCheck, CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";
import { submitEnquiry } from "@/lib/contact.functions";
import { contactSchema, SERVICE_OPTIONS, BUDGET_OPTIONS } from "@/lib/contact";
import { SITE, mailtoLink, whatsappLink } from "@/lib/site";

const field = "w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm outline-hidden transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/30";

export function ContactSection() {
  const send = useServerFn(submitEnquiry);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const mutation = useMutation({ mutationFn: send });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0] ?? "");
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  const done = mutation.data?.ok === true;
  const failed = mutation.isError || mutation.data?.ok === false;

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-36">
      <div aria-hidden className="absolute left-1/2 top-1/3 size-[40rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[160px]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-primary">Start a project</p>
          <h2 className="text-balance text-4xl font-semibold tracking-tight text-gradient md:text-6xl">
            Let's build what's <span className="font-display font-normal italic text-gradient-primary">next.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">Book a free 30-minute consultation. Tell us where you want to go — we'll reply within one business day with next steps.</p>
          <div className="mt-10 space-y-3">
            {[
              { icon: CalendarCheck, label: "Free consultation", sub: "No obligation, NDA on request", href: "#enquiry" },
              { icon: MessageCircle, label: "WhatsApp", sub: SITE.whatsappLabel, href: whatsappLink(), ext: true },
              { icon: Mail, label: "Email", sub: SITE.email, href: mailtoLink() },
            ].map((c) => (
              <a key={c.label} href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="glass group flex items-center gap-4 rounded-2xl border border-border p-4 transition-colors hover:border-primary/40">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary"><c.icon className="size-5" aria-hidden /></span>
                <span className="min-w-0 flex-1"><span className="block font-medium">{c.label}</span><span className="block truncate text-sm text-muted-foreground">{c.sub}</span></span>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" aria-hidden />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div id="enquiry" className="glass rounded-3xl border border-border p-6 md:p-10">
            {done ? (
              <div className="flex min-h-[28rem] flex-col items-center justify-center text-center" role="status">
                <CheckCircle2 className="size-12 text-primary" aria-hidden />
                <h3 className="mt-6 text-2xl font-semibold">Thank you — enquiry received.</h3>
                <p className="mt-2 max-w-sm text-muted-foreground">We'll review your project and get back to you within one business day.</p>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
                <input type="text" name="trap" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                <Field label="Full name *" name="name" error={errors["name"]}><input id="name" name="name" autoComplete="name" className={field} placeholder="Jane Cooper" /></Field>
                <Field label="Work email *" name="email" error={errors["email"]}><input id="email" name="email" type="email" autoComplete="email" className={field} placeholder="jane@company.com" /></Field>
                <Field label="Company" name="company"><input id="company" name="company" autoComplete="organization" className={field} placeholder="Company Ltd." /></Field>
                <Field label="Country" name="country"><input id="country" name="country" autoComplete="country-name" className={field} placeholder="United Kingdom" /></Field>
                <Field label="Service" name="service">
                  <select id="service" name="service" className={field} defaultValue=""><option value="">Select a service</option>{SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
                </Field>
                <Field label="Budget (USD)" name="budget">
                  <select id="budget" name="budget" className={field} defaultValue=""><option value="">Select a range</option>{BUDGET_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Project details *" name="message" error={errors["message"]}><textarea id="message" name="message" rows={5} className={field} placeholder="What are you building, and what does success look like?" /></Field>
                </div>
                {failed && <p role="alert" className="text-sm text-destructive sm:col-span-2">Something went wrong. Please try again or reach us on WhatsApp.</p>}
                <button type="submit" disabled={mutation.isPending} className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02] disabled:opacity-60 sm:col-span-2">
                  {mutation.isPending ? "Sending…" : "Send enquiry"} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, name, error, children }: { label: string; name: string; error?: string | undefined; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-xs font-medium text-muted-foreground">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}
