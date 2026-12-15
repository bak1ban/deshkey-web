import { ArrowUpRight, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { BRAND } from "@/config/brand";
import { BrandMark } from "./brand-mark";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/smirox-ventures-llp/",
    label: "SmiRox Ventures LLP on LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/people/SmiRox-Ventures-LLP/61580668888320/",
    label: "SmiRox Ventures LLP on Facebook",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21V12.75H16.25L16.67 9.5H13.5V7.43C13.5 6.49 13.76 5.85 15.11 5.85H16.82V2.95C16.52 2.91 15.51 2.82 14.34 2.82C11.88 2.82 10.2 4.32 10.2 7.08V9.5H7.45V12.75H10.2V21H13.5Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@SmiRoxGlobal",
    label: "SmiRox on YouTube",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.47A2.75 2.75 0 0 0 2.42 7.19C1.95 8.9 1.95 12 1.95 12s0 3.1.47 4.81a2.75 2.75 0 0 0 1.94 1.94c1.71.47 7.64.47 7.64.47s5.93 0 7.64-.47a2.75 2.75 0 0 0 1.94-1.94c.47-1.71.47-4.81.47-4.81s0-3.1-.47-4.81ZM10 15.05V8.95L15.27 12 10 15.05Z"
        />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/smiroxglobal/",
    label: "SmiRox on Instagram",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <BrandMark inverted />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-foreground/70">Property management and NRI compliance for Bengaluru homes, under one accountable company.</p>
          <div className="mt-6 flex flex-wrap items-center gap-2.5" aria-label="Social media">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="grid size-10 place-items-center rounded-full border border-ink-foreground/15 text-ink-foreground/75 transition-colors hover:border-accent/60 hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                {item.icon}
              </a>
            ))}
          </div>
          <div className="mt-6 max-w-sm border-t border-ink-foreground/10 pt-5">
            <p className="text-[11px] font-medium tracking-[0.14em] text-ink-foreground/50">
              ALSO BY SMIROX
            </p>
            <a
              href="https://famease.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 inline-flex items-center gap-3 rounded-lg py-1 pr-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <img
                src="/famease-logo.png"
                alt="FamEase logo"
                width={42}
                height={42}
                className="size-[42px] shrink-0 object-contain"
              />
              <span className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold leading-tight text-ink-foreground transition-colors group-hover:text-accent">
                  FamEase
                  <ArrowUpRight
                    className="size-3.5 text-ink-foreground/50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-0.5 block text-xs leading-snug text-ink-foreground/65">
                  Family documentation, simplified.
                </span>
              </span>
            </a>
          </div>
        </div>
        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-foreground/80">
            <li className="flex items-center gap-2"><Mail className="size-4" aria-hidden="true" /><a href={`mailto:${BRAND.email}`} className="hover:text-ink-foreground">{BRAND.email}</a></li>
            <li className="flex items-center gap-2"><Phone className="size-4" aria-hidden="true" /><a href={`tel:${BRAND.phone.replace(/\s+/g, "")}`} className="hover:text-ink-foreground">{BRAND.phone}</a></li>
            <li className="flex items-center gap-2"><MessageCircle className="size-4" aria-hidden="true" /><a href={BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink-foreground">WhatsApp</a></li>
            <li className="flex items-center gap-2"><MapPin className="size-4" aria-hidden="true" />{BRAND.address}</li>
          </ul>
        </div>
        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">Quick links</h3>
          <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-ink-foreground/80">
            {[["Services", "#services"], ["Pricing", "#pricing"], ["How it works", "#how"], ["Standards", "#standards"], ["Areas", "#areas"], ["FAQ", "#faq"], ["Consultation", "#consult"]].map(([l, h]) => (
              <li key={h}><a href={h} className="hover:text-ink-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto max-w-7xl space-y-2 px-5 py-6 text-xs text-ink-foreground/60">
          <p>Tax and legal services are delivered with partner chartered accountants and advocates. Information on this site is general and not tax advice.</p>
          <p>© {year} {BRAND.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
