import { Check, Gift } from "lucide-react";
import { Reveal, SectionHeading } from "./reveal";

const TIERS = [
  {
    name: "Guardian", for: "Vacant home or plot care", price: "₹2,500", unit: "/month",
    note: "₹3,500 for villas/plots over 2,400 sq ft",
    items: ["Monthly visit with geotagged photos & video", "Bill and property-tax payment", "Society liaison", "Encroachment check", "Annual condition report"],
  },
  {
    name: "Rent Assured Lite", for: "Tenanted homes", price: "8%", unit: "of monthly rent",
    note: "Min ₹2,500 · one-time placement fee of 50% of one month's rent",
    items: ["Everything in Guardian", "Tenant search, KYC & police verification", "Registered rent agreement", "Rent collection into NRO", "TDS done for the tenant (TAN, challan, 27Q, 16A)", "Quarterly inspections", "Repairs at cost"],
  },
  {
    name: "Complete NRI", for: "Zero involvement", price: "10%", unit: "of monthly rent", featured: true,
    note: "Min ₹4,000 · placement fee waived on renewals",
    items: ["Everything in Lite", "Annual Section 197 lower-TDS application", "ITR filing with DTAA advice", "Form 15CA/15CB repatriation support", "Move-out deposit settlement", "24x7 tenant helpline", "Owner dashboard with live ledger"],
  },
];

const ALACARTE = [
  ["PoA drafting & Karnataka adjudication support", "₹7,500"],
  ["Section 197 certificate alone", "₹6,000"],
  ["NRI ITR filing", "₹5,000–12,000"],
  ["Khata / e-khata transfer or update", "from ₹10,000"],
  ["New-purchase handover & snag inspection", "₹6,000"],
  ["Renovation & repainting", "At cost + 10% project fee"],
  ["Sale support (with capital-gains & repatriation planning)", "1% of sale value"],
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading center eyebrow="Pricing" title="One published rate card." intro="All prices in INR. GST as applicable." />

        <Reveal className="mx-auto mt-10 flex max-w-4xl flex-col items-start gap-4 rounded-3xl bg-accent p-6 text-accent-foreground transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:flex-row sm:items-center">
          <Gift className="size-8 shrink-0" aria-hidden="true" />
          <p className="text-sm leading-relaxed sm:text-base"><strong className="font-semibold">Founding owners:</strong> first three months of Complete NRI at Lite pricing + a free compliance health check (TDS status, PoA review, NRO setup, property-tax dues).</p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {TIERS.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <article className={`relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2.5 hover:scale-[1.01] hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 ${t.featured ? "border-primary bg-primary text-primary-foreground shadow-lift" : "border-border bg-card shadow-soft hover:border-accent/40"}`}>
                {t.featured && <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">Most popular · Zero involvement</span>}
                <h3 className="text-2xl font-medium">{t.name}</h3>
                <p className={`mt-1 text-sm ${t.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{t.for}</p>
                <p className="mt-6"><span className="font-serif text-5xl font-medium">{t.price}</span> <span className={`text-sm ${t.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{t.unit}</span></p>
                <p className={`mt-2 text-xs ${t.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{t.note}</p>
                <ul className="mt-7 flex-1 space-y-3 text-sm">
                  {t.items.map((it) => (
                    <li key={it} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />{it}</li>
                  ))}
                </ul>
                <a href="#consult" className={`mt-8 rounded-full px-5 py-3 text-center text-sm font-semibold transition ${t.featured ? "bg-accent text-accent-foreground hover:bg-accent/90" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}>Book a free consultation</a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 grid gap-3 rounded-3xl border border-border bg-secondary p-6 text-sm md:grid-cols-4">
          <p className="font-semibold">Furnished / corporate lease: 12–15% of rent</p>
          {["Percentage fees only in tenanted months", "No markup on repairs over ₹10,000", "One published rate card, no hidden charges"].map((p) => (
            <p key={p} className="flex gap-2 text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />{p}</p>
          ))}
        </Reveal>

        <Reveal className="mt-14">
          <h3 className="text-2xl font-medium">À la carte</h3>
          <div className="mt-5 overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-shadow duration-300 hover:shadow-lift">
            <table className="w-full text-sm">
              <caption className="sr-only">À la carte services and prices</caption>
              <thead className="sr-only"><tr><th scope="col">Service</th><th scope="col">Price</th></tr></thead>
              <tbody>
                {ALACARTE.map(([s, p]) => (
                  <tr key={s} className="border-b border-border last:border-0">
                    <td className="p-5">{s}</td>
                    <td className="p-5 text-right font-semibold whitespace-nowrap">{p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
