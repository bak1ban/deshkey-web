import {
  AlertTriangle, Banknote, Building2, CalendarClock, Camera, Check, ClipboardCheck, Clock, Eye, FileSignature, FileText,
  Globe2, Hammer, HandCoins, Home, KeyRound, Landmark, Lock, MapPin, MessageSquareWarning, Minus, PhoneCall, Receipt,
  Search, ShieldCheck, Sparkles, Timer, UserCheck, UserRound, Users, Video, Wrench,
} from "lucide-react";
import type { ReactNode } from "react";
import { Reveal, SectionHeading } from "./reveal";
import { BRAND } from "@/config/brand";

const wrap = "mx-auto max-w-7xl px-5";

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`h-full rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2.5 hover:scale-[1.01] hover:border-accent/40 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 ${className}`}
    >
      {children}
    </div>
  );
}
function IconBox({ children }: { children: ReactNode }) {
  return <span aria-hidden="true" className="grid size-11 place-items-center rounded-2xl bg-accent-soft text-accent">{children}</span>;
}

export function Countries() {
  const list = [["🇺🇸", "United States"], ["🇬🇧", "United Kingdom"], ["🇦🇪", "UAE"], ["🇸🇬", "Singapore"], ["🇦🇺", "Australia"], ["🇨🇦", "Canada"]];
  return (
    <section aria-label="Countries we serve" className="border-y border-border bg-card">
      <div className={`${wrap} flex flex-col items-center gap-5 py-7 lg:flex-row lg:justify-between`}>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Serving NRIs in</p>
        <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3">
          {list.map(([f, n]) => (
            <li key={n} className="flex items-center gap-2 text-sm font-medium"><span aria-hidden="true" className="text-xl">{f}</span>{n}</li>
          ))}
        </ul>
        <p className="inline-flex items-center gap-2 text-sm text-muted-foreground"><Globe2 className="size-4 text-accent" aria-hidden="true" /> Calls scheduled in your time zone</p>
      </div>
    </section>
  );
}

export function Problems() {
  const items = [
    [Receipt, "31.2% TDS nobody gets right", "Tenants must deduct TDS on rent paid to NRIs. Most refuse, forget, or file it wrong — and the notice comes to you."],
    [Clock, "Refunds stuck for a year", "Excess TDS sits with the department until you file a return and chase the refund from abroad."],
    [Landmark, "FEMA & repatriation paperwork", "NRO accounts, Form 15CA/15CB and bank formalities, just to move your own rent overseas."],
    [AlertTriangle, "Power of Attorney misuse", "A broad PoA in the wrong hands can put your title at risk. Many owners sign one out of necessity."],
    [Home, "Vacancy and neglect", "Months without a tenant, leaks no one notices, society dues piling up quietly."],
    [MessageSquareWarning, "Updates by WhatsApp, if at all", "A blurry photo now and then. No ledger, no receipts, no real picture of your asset."],
    [Users, "Tired relatives doing it all", "Parents and siblings chasing tenants and plumbers — and it strains the relationship."],
  ] as const;
  return (
    <section className="py-24 md:py-32">
      <div className={wrap}>
        <SectionHeading eyebrow="The problem" title={<>Owning a home 10,000 km away <em className="text-accent">shouldn't feel like this.</em></>} />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 60}>
              <Card><IconBox><Icon className="size-5" /></IconBox><h3 className="mt-5 text-xl font-medium">{t}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p></Card>
            </Reveal>
          ))}
          <Reveal delay={420}>
            <div className="flex h-full flex-col justify-between rounded-3xl bg-ink p-7 text-ink-foreground transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2.5 hover:scale-[1.01] hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100">
              <p className="font-serif text-2xl leading-snug">There's a better way to own from abroad.</p>
              <a href="#consult" className="mt-6 inline-flex w-fit rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground">Book a free consultation</a>
            </div>
          </Reveal>
        </div>
        <p className="mt-8 text-xs text-muted-foreground">Context: NRIs are about 15% of Bengaluru housing sales (industry estimates). 31.2% TDS (incl. surcharge and cess) applies to rent paid to NRIs under Section 195 of the Income-tax Act.</p>
      </div>
    </section>
  );
}

export function Difference() {
  const cols = ["Brokers / local agents", "Big property portals", "NRI tax consultants", BRAND.wordmark];
  const rows: [string, (boolean | "partial")[]][] = [
    ["Tenant finding", [true, true, false, true]],
    ["On-ground inspections", ["partial", false, false, true]],
    ["TDS on tenant's behalf", [false, false, "partial", true]],
    ["Section 197 lower-TDS certificate", [false, false, true, true]],
    ["ITR filing", [false, false, true, true]],
    ["Repatriation (Form 15CA/CB)", [false, false, true, true]],
    ["One named manager", ["partial", false, "partial", true]],
    ["Transparent live ledger", [false, "partial", false, true]],
  ];
  const cell = (v: boolean | "partial") =>
    v === true ? <Check className="mx-auto size-5 text-success" aria-label="Yes" /> : v === "partial" ? <span className="text-xs text-muted-foreground">Sometimes</span> : <Minus className="mx-auto size-5 text-muted-foreground/50" aria-label="No" />;
  return (
    <section id="difference" className="bg-secondary py-24 md:py-32">
      <div className={wrap}>
        <SectionHeading eyebrow="What makes us different" title="The only Bengaluru firm that manages your home on the ground and handles your NRI paperwork." intro="Property managers don't do NRI compliance. Tax firms don't run properties. We do both, under one accountable company." />
        <Reveal className="mt-14 overflow-x-auto rounded-3xl border border-border bg-card shadow-soft">
          <table className="w-full min-w-[720px] text-sm">
            <caption className="sr-only">Comparison of service types</caption>
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="p-5 text-left font-medium text-muted-foreground">What you need</th>
                {cols.map((c, i) => (
                  <th key={c} scope="col" className={`p-5 text-center font-semibold ${i === 3 ? "bg-primary font-serif text-base text-primary-foreground" : ""}`}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, vals]) => (
                <tr key={label} className="border-b border-border last:border-0">
                  <th scope="row" className="p-5 text-left font-medium">{label}</th>
                  {vals.map((v, i) => <td key={i} className={`p-5 text-center ${i === 3 ? "bg-primary/5" : ""}`}>{cell(v)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

export function Promises() {
  const p = [
    [FileText, "Compliance done, not advised", "We deposit TDS for your tenant every month and apply for your Section 197 certificate every year. ITR and repatriation paperwork are included in our top plan."],
    [PhoneCall, "One named manager", "A real person in your time-zone hours, plus a 24x7 owner line. No call-centre queue, no ticket numbers."],
    [Eye, "Total visibility", "Geotagged photo and video inspections, a live ledger, and every repair over ₹10,000 approved by you with two quotes."],
    [Lock, "Your money is ring-fenced", "Rent and deposits sit in a segregated collection account, reconciled monthly. Payouts reach your NRO within 5 working days."],
    [ShieldCheck, "No blanket Power of Attorney", "We work on narrow, revocable authority. Sale and title decisions always stay with you."],
  ] as const;
  return (
    <section className="py-24 md:py-32">
      <div className={wrap}>
        <SectionHeading eyebrow="Our five promises" title="Written down, so you can hold us to them." />
        <div className="mt-14 grid gap-5 md:grid-cols-6">
          {p.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 70} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
              <Card className="relative overflow-hidden">
                <span aria-hidden="true" className="absolute right-6 top-4 font-serif text-7xl text-accent/15">{i + 1}</span>
                <IconBox><Icon className="size-5" /></IconBox>
                <h3 className="mt-6 text-2xl font-medium">{t}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{d}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const s = [
    [Search, "Tenant search & verification", "Marketing, viewings, Aadhaar/PAN KYC and police verification."],
    [FileSignature, "Registered rent agreement", "Drafted and registered, with owner e-sign from abroad."],
    [Banknote, "Rent collection to NRO", "Collected, reconciled and credited to your NRO account."],
    [Receipt, "TDS, fully handled", "TAN, monthly challan, Form 27Q and Form 16A."],
    [ClipboardCheck, "Section 197 certificate", "Lower-TDS certificate application, so less tax is held back."],
    [FileText, "NRI ITR filing", "Returns with DTAA advice through our partner CA."],
    [Landmark, "Repatriation support", "Form 15CA/15CB and bank paperwork to move funds abroad."],
    [Wrench, "Inspections & maintenance", "Scheduled visits and vetted vendors for repairs."],
    [KeyRound, "Vacant home & plot care", "Encroachment checks, bills and property-tax payments."],
    [HandCoins, "Move-out & deposit settlement", "Inspection, deductions agreed in writing, quick relisting."],
  ] as const;
  return (
    <section id="services" className="bg-ink py-24 text-ink-foreground md:py-32">
      <div className={wrap}>
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Services</p>
          <h2 className="mt-3 text-3xl font-medium leading-tight sm:text-4xl md:text-5xl">Everything a home abroad needs, in one place.</h2>
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-ink-foreground/10 sm:grid-cols-2 lg:grid-cols-5">
          {s.map(([Icon, t, d]) => (
            <div key={t} className="group bg-ink p-6 transition-colors duration-300 hover:bg-ink-foreground/[0.06]">
              <Icon className="size-6 text-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 motion-reduce:transition-none" aria-hidden="true" />
              <h3 className="mt-4 font-sans text-base font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-foreground/65">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    [Video, "Book a 20-minute video call", "At a time that suits your time zone."],
    [Camera, "Free property inspection", "A full photo report within 7 days."],
    [FileSignature, "Sign digitally", "E-sign from anywhere in the world."],
    [Sparkles, "Relax", "We find the tenant, collect rent, handle TDS and tax, and report everything in your dashboard."],
  ] as const;
  return (
    <section id="how" className="py-24 md:py-32">
      <div className={wrap}>
        <SectionHeading center eyebrow="How it works" title="Four steps. Then you're done." />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <div aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-border md:block" />
          {steps.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 100}>
              <li className="relative text-center">
                <span className="relative mx-auto grid size-14 place-items-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-soft"><Icon className="size-5" aria-hidden="true" /></span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Step {i + 1}</p>
                <h3 className="mt-2 text-xl font-medium">{t}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">{d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Standards() {
  const s = [
    [Camera, "Onboarding inspection", "Within 7 days", "80+ photos, video walkthrough, meter readings, inventory."],
    [Timer, "Time to tenant", "30-day target", "From listing to signed agreement."],
    [UserCheck, "Tenant screening", "4-point check", "Aadhaar/PAN KYC, employer verification, 2 references, police verification."],
    [Banknote, "NRO credited", "5 working days", "From rent receipt to your account."],
    [Receipt, "TDS deposited", "By the 7th", "Of next month. 27Q quarterly, Form 16A within 15 days."],
    [Hammer, "Response time", "4 hours", "For emergencies. Routine requests within 72 hours."],
    [CalendarClock, "Inspections", "Quarterly / monthly", "Tenanted / vacant. Report within 24 hours."],
    [HandCoins, "Move-out", "15 days", "Deposit settled; home relisted within 10 days."],
  ] as const;
  return (
    <section id="standards" className="bg-secondary py-24 md:py-32">
      <div className={wrap}>
        <SectionHeading eyebrow="Service standards" title="Our published promises." intro="We're a new company, so instead of reviews we give you numbers to hold us to." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([Icon, t, big, d], i) => (
            <Reveal key={t} delay={i * 50}>
              <Card>
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground"><Icon className="size-4 text-accent" aria-hidden="true" />{t}</div>
                <p className="mt-4 font-serif text-3xl font-medium">{big}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Areas() {
  const clusters = [
    ["North Bengaluru", ["Hebbal", "Yelahanka", "Thanisandra"]],
    ["East Bengaluru", ["Whitefield", "Sarjapur Road", "KR Puram"]],
  ] as const;
  return (
    <section id="areas" className="py-24 md:py-32">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-2`}>
        <div>
          <SectionHeading eyebrow="Where we operate" title="Launching in North and East Bengaluru." intro="Focused clusters mean faster inspections and managers who know every society and builder." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {clusters.map(([c, list]) => (
              <Reveal key={c}>
                <Card>
                  <p className="flex items-center gap-2 font-serif text-xl"><MapPin className="size-5 text-accent" aria-hidden="true" />{c}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">{list.map((a) => <li key={a}>{a}</li>)}</ul>
                </Card>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-dashed border-accent/50 px-4 py-2 text-sm text-muted-foreground">
            <Building2 className="size-4 text-accent" aria-hidden="true" /> South Bengaluru (Electronic City, Kanakapura Road, JP Nagar) coming soon
          </p>
        </div>
        <Reveal delay={120}>
          <img src="https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=1200&q=75&auto=format&fit=crop" alt="Bengaluru cityscape" width={1200} height={900} loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift" />
        </Reveal>
      </div>
    </section>
  );
}

export function Founder() {
  return (
    <section className="bg-secondary py-24 md:py-32">
      <div className={`${wrap} grid items-center gap-10 md:grid-cols-[auto_1fr]`}>
        <Reveal>
          <div className="grid size-40 place-items-center rounded-full border-4 border-card bg-muted shadow-soft" role="img" aria-label="Founder photo placeholder">
            <UserRound className="size-16 text-muted-foreground" aria-hidden="true" />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Why we started</p>
          <blockquote className="mt-4 font-serif text-2xl leading-snug sm:text-3xl">“[Founder story — to be provided]”</blockquote>
          <p className="mt-5 text-sm text-muted-foreground">[Founder name and role — to be provided]</p>
        </Reveal>
      </div>
    </section>
  );
}
