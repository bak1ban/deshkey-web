import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, BadgeCheck, Camera, CheckCircle2, FileCheck2, IndianRupee, ShieldCheck, UserRound } from "lucide-react";
import { Reveal } from "./reveal";

const CHIPS = ["One named manager", "TDS handled every month", "No blanket Power of Attorney", "Payouts in 5 working days"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div aria-hidden="true" className="absolute -right-40 -top-40 size-[36rem] rounded-full bg-accent-soft blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-accent" /> Property management + NRI compliance, one company
          </p>
          <h1 className="mt-6 text-4xl font-medium leading-[1.05] text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
            Your home in Bengaluru, handled <em className="text-accent">like you never left.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Tenants, rent, TDS, tax returns and repatriation — handled end to end by one named manager who answers to you, in your time zone.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#consult" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-lift transition hover:bg-primary/90">
              Book a free consultation <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#consult" className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/20 bg-card px-7 py-4 text-sm font-semibold text-foreground transition hover:border-primary/50">
              Get a free compliance health check
            </a>
          </div>
          <ul className="mt-9 flex flex-wrap gap-2.5" aria-label="What you get">
            {CHIPS.map((c) => (
              <li key={c} className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-2 text-xs font-medium text-secondary-foreground">
                <CheckCircle2 className="size-3.5 text-accent" aria-hidden="true" /> {c}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={150}><DashboardMock /></Reveal>
      </div>
    </section>
  );
}

function DashboardMock() {
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setJoined(true);
      return;
    }
    const timer = window.setTimeout(() => setJoined(true), 280);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <figure aria-label="Example of the owner dashboard" className="relative mx-auto w-full max-w-md">
      <div className="rounded-3xl border border-border bg-card p-6 shadow-lift transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Owner dashboard · sample</p>
            <p className="mt-1 font-serif text-lg font-medium">3 BHK · Thanisandra</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success"><BadgeCheck className="size-3.5" aria-hidden="true" /> Tenanted</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Stat icon={<IndianRupee className="size-4" />} label="Rent received · Oct" value="₹48,000" note="Credited to NRO" />
          <Stat icon={<FileCheck2 className="size-4" />} label="TDS deposited" value="₹14,976" note="Challan filed 6 Nov" />
        </div>
        <div className="mt-3 overflow-hidden rounded-2xl border border-border">
          <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&q=75&auto=format&fit=crop" alt="Living room from the last inspection" width={900} height={500} className="h-40 w-full object-cover" fetchPriority="high" />
          <div className="flex items-center justify-between bg-muted px-4 py-3 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium"><Camera className="size-3.5 text-accent" aria-hidden="true" /> Last inspection · 84 photos</span>
            <span className="text-muted-foreground">Geotagged · 2 Nov</span>
          </div>
        </div>
        <ul className="mt-4 space-y-2 text-sm">
          {[["Form 27Q (Q2)", "Filed"], ["Plumbing repair ₹3,200", "Approved by you"], ["Next payout", "In 5 working days"]].map(([a, b]) => (
            <li key={a} className="flex justify-between gap-3 border-b border-border pb-2 last:border-0"><span className="text-muted-foreground">{a}</span><span className="font-medium">{b}</span></li>
          ))}
        </ul>
      </div>
      <div
        data-testid="hero-pill-manager"
        data-joined={joined}
        className={`absolute -bottom-6 -left-2 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-soft transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:transition-none sm:-left-10 ${
          joined
            ? "translate-x-0 translate-y-0 opacity-100 hover:-translate-y-2 hover:shadow-lift"
            : "-translate-x-6 translate-y-6 opacity-90 sm:-translate-x-14 sm:translate-y-10"
        }`}
      >
        <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground"><UserRound className="size-4" aria-hidden="true" /></span>
        <div className="text-xs"><p className="font-semibold">Your named manager</p><p className="text-muted-foreground">Available 7–10 pm your time</p></div>
      </div>
      <div
        data-testid="hero-pill-account"
        data-joined={joined}
        className={`absolute right-0 -top-4 flex items-center gap-2 rounded-2xl bg-ink px-4 py-2.5 text-xs font-medium text-ink-foreground shadow-soft transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:transition-none sm:-right-3 sm:-top-5 ${
          joined
            ? "translate-x-0 translate-y-0 opacity-100 hover:-translate-y-2 hover:shadow-lift"
            : "translate-x-6 -translate-y-6 opacity-90 sm:translate-x-14 sm:-translate-y-10"
        }`}
      >
        <ShieldCheck className="size-4 text-accent" aria-hidden="true" /> Segregated rent account
      </div>
    </figure>
  );
}

function Stat({ icon, label, value, note }: { icon: ReactNode; label: string; value: string; note: string }) {
  return (
    <div className="rounded-2xl bg-muted p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:bg-card hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <span className="text-accent" aria-hidden="true">{icon}</span>
      <p className="mt-2 text-xs text-muted-foreground">{label}</p>
      <p className="font-serif text-2xl font-medium">{value}</p>
      <p className="text-[11px] text-muted-foreground">{note}</p>
    </div>
  );
}
