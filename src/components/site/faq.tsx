import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading, Reveal } from "./reveal";

export const FAQS: [string, string][] = [
  ["Do I need to be in India to sign up?", "No. The consultation is a video call, the onboarding inspection is done by us, and the management agreement is signed by e-sign. If a registered document needs your signature (for example a rent agreement or a specific authority), we guide you through e-sign or execution at the nearest Indian mission, depending on what the document requires."],
  ["How do you handle TDS when the tenant is an individual?", "When rent is paid to an NRI, the tenant — even an individual — must deduct TDS under Section 195, which needs the tenant to hold a TAN. We help the tenant obtain a TAN, compute the deduction, deposit it by challan by the 7th of the following month, file the quarterly Form 27Q and issue Form 16A to you, so the credit shows in your tax records."],
  ["What is a Section 197 lower-TDS certificate and how much can it save?", "If your actual tax liability in India is lower than the standard 31.2% deduction, you can apply to the Income Tax Department under Section 197 for a certificate allowing a lower (or nil) rate. Instead of waiting a year for a refund, more of your rent reaches you each month. The saving depends on your income, deductions and DTAA position, and the rate is decided by the tax officer — we assess eligibility before applying."],
  ["Can you help me repatriate rent to my overseas account?", "Yes. Rent is credited to your NRO account. Current income such as rent, net of applicable taxes, can generally be remitted abroad; remittances from NRO balances are subject to an overall limit of USD 1 million per financial year under RBI rules. Banks usually require Form 15CA, and a CA certificate in Form 15CB where applicable. We prepare the paperwork with our partner CA and coordinate with your bank."],
  ["Do I need to give you a Power of Attorney?", "No blanket PoA. We work on a management agreement with narrow, revocable authority for specific tasks such as tenant agreements and paying bills. Sale, mortgage and title decisions always stay with you. If you choose a specific PoA for a task, we can draft it and support Karnataka adjudication as an à la carte service."],
  ["Where does my rent money sit?", "Rent and security deposits are collected into a segregated collection account kept separate from our operating funds, reconciled monthly, and credited to your NRO within 5 working days of receipt. Every rupee shows in your ledger."],
  ["How do you choose tenants?", "Every tenant goes through Aadhaar/PAN KYC, employer verification, two references and police verification before an agreement is signed. You see the shortlist and approve the final tenant."],
  ["What if the flat stays vacant — do I still pay?", "Percentage fees apply only in months the home is tenanted. If you want the home cared for while empty, the Guardian plan covers monthly visits, bills and property tax for a flat monthly fee."],
  ["Who approves repairs and how are costs controlled?", "Routine repairs are done by vetted vendors at cost. Any repair over ₹10,000 needs your approval and comes with two quotes. We add no markup on those repairs."],
  ["Which areas of Bengaluru do you cover?", "At launch: North Bengaluru (Hebbal, Yelahanka, Thanisandra) and East Bengaluru (Whitefield, Sarjapur Road, KR Puram). South Bengaluru (Electronic City, Kanakapura Road, JP Nagar) is coming soon — tell us your location in the form and we'll let you know."],
  ["Can you help with a newly handed-over flat from a builder?", "Yes. Our new-purchase handover and snag inspection checks the flat against the agreement, documents defects with photos, follows up with the builder, and can then move straight into tenant search."],
  ["How do I cancel?", "Our agreements have a simple written notice period, with no lock-in beyond any active rent agreement we have arranged. We hand over all documents, keys, ledgers and deposit records when you leave."],
];

export function Faq() {
  return (
    <section id="faq" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="FAQ" title="Careful answers to real questions." />
          <Reveal><p className="mt-6 text-sm text-muted-foreground">Tax specifics are confirmed by our partner chartered accountant for each owner. Rules referenced here may change; this is general information, not tax advice.</p></Reveal>
        </div>
        <Reveal>
          <Accordion type="single" collapsible className="rounded-3xl border border-border bg-card px-6 shadow-soft transition-shadow duration-300 hover:shadow-lift">
            {FAQS.map(([q, a], i) => (
              <AccordionItem key={q} value={`q${i}`}>
                <AccordionTrigger className="text-left text-base font-medium">{q}</AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
