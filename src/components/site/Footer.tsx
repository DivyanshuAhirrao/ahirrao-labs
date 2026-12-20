import { Logo } from "./Logo";
import { SITE, mailtoLink, whatsappLink } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border pt-16 pb-10">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">{SITE.tagline} A technology-driven digital solutions partner for businesses worldwide. Founded by {SITE.founder}.</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a className="hover:text-foreground" href={mailtoLink()}>{SITE.email}</a></li>
            <li><a className="hover:text-foreground" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {SITE.whatsappLabel}</a></li>
            <li>Serving clients worldwide</li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Follow</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {SITE.socials.map((s) => (
              <li key={s.label}><a className="hover:text-foreground" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
            <li><a className="hover:text-foreground" href={SITE.url} target="_blank" rel="noopener noreferrer">Founder's site</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col justify-between gap-3 border-t border-border px-5 pt-8 text-xs text-muted-foreground sm:flex-row md:px-8">
        <p>© {year} Ahirrao Labs. All rights reserved.</p>
        <p>Engineering Digital Excellence.</p>
      </div>
    </footer>
  );
}
