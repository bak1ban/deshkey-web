import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Clock, Globe2, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { AREAS, COUNTRIES, DIAL_CODES, INTERESTS, PROPERTY_TYPES, STATUSES, leadSchema, type LeadInput } from "@/lib/lead-schema";

const field = "mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-hidden focus:border-ring focus:ring-3 focus:ring-ring/20";

export function LeadForm() {
  const [done, setDone] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: { whatsapp_country_code: "+1" },
  });
  const onSubmit = async (v: LeadInput) => {
    setErr(null);
    const { error } = await supabase.from("consultation_requests").insert({ ...v, message: v.message || null });
    if (error) return setErr("Something went wrong. Please try again or email us.");
    setDone(true);
  };
  const E = ({ k }: { k: keyof LeadInput }) => errors[k] ? <p role="alert" className="mt-1 text-xs text-destructive">{String(errors[k]?.message)}</p> : null;
  const Sel = ({ k, label, opts }: { k: keyof LeadInput; label: string; opts: readonly string[] }) => (
    <label className="block text-sm font-medium">{label}
      <select {...register(k)} defaultValue="" className={field}><option value="" disabled>Select…</option>{opts.map((o) => <option key={o}>{o}</option>)}</select>
      <E k={k} />
    </label>
  );
  return (
    <section id="consult" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-3xl bg-ink p-8 text-ink-foreground transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Free consultation</p>
          <h2 className="mt-3 text-3xl font-medium md:text-4xl">Let's talk about your home.</h2>
          <p className="mt-4 text-ink-foreground/70">Includes a free compliance health check for founding owners.</p>
          <ul className="mt-8 space-y-5">
            {[[Clock, "Reply within 1 business day"], [Globe2, "Call scheduled in your time zone"], [ShieldCheck, "No obligation"]].map(([Icon, t]) => {
              const I = Icon as typeof Clock;
              return <li key={t as string} className="flex items-center gap-3"><I className="size-5 text-accent" aria-hidden="true" />{t as string}</li>;
            })}
          </ul>
        </div>
        <div className="rounded-3xl border border-border bg-card p-8 shadow-soft md:p-10">
          {done ? (
            <div className="py-16 text-center" role="status">
              <CheckCircle2 className="mx-auto size-14 text-success" aria-hidden="true" />
              <h3 className="mt-5 text-3xl font-medium">Thank you — we've got it.</h3>
              <p className="mt-3 text-muted-foreground">Your manager will reply within 1 business day to schedule a call in your time zone.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">Full name<input {...register("full_name")} autoComplete="name" className={field} /><E k="full_name" /></label>
              <label className="block text-sm font-medium">Email<input type="email" {...register("email")} autoComplete="email" className={field} /><E k="email" /></label>
              <div className="sm:col-span-2">
                <span className="block text-sm font-medium" id="wa">WhatsApp number</span>
                <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-2" role="group" aria-labelledby="wa">
                  <select aria-label="Country code" {...register("whatsapp_country_code")} className={field}>{DIAL_CODES.map((c) => <option key={c}>{c}</option>)}</select>
                  <input aria-label="WhatsApp number" inputMode="tel" {...register("whatsapp_number")} className={field} />
                </div>
                <E k="whatsapp_number" />
              </div>
              <Sel k="country" label="Country of residence" opts={COUNTRIES} />
              <Sel k="property_location" label="Property location in Bengaluru" opts={AREAS} />
              <Sel k="property_type" label="Property type" opts={PROPERTY_TYPES} />
              <Sel k="current_status" label="Current status" opts={STATUSES} />
              <Sel k="interested_in" label="Interested in" opts={INTERESTS} />
              <label className="block text-sm font-medium">Preferred call time (your time zone)<input {...register("preferred_call_time")} placeholder="e.g. Weekdays after 7 pm EST" className={field} /><E k="preferred_call_time" /></label>
              <label className="block text-sm font-medium sm:col-span-2">Message (optional)<textarea rows={4} {...register("message")} className={field} /><E k="message" /></label>
              <label className="flex gap-3 text-sm text-muted-foreground sm:col-span-2"><input type="checkbox" {...register("consent")} className="mt-1 size-4 accent-[var(--accent)]" />I agree to be contacted about my enquiry by email, phone or WhatsApp.</label>
              <div className="sm:col-span-2"><E k="consent" /></div>
              {err && <p role="alert" className="text-sm text-destructive sm:col-span-2">{err}</p>}
              <button type="submit" disabled={isSubmitting} className="rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60 sm:col-span-2">{isSubmitting ? "Sending…" : "Book a free consultation"}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
