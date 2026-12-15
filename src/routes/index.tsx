import { createFileRoute } from "@tanstack/react-router";
import { Header, WhatsAppButton } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Areas, Countries, Difference, Founder, HowItWorks, Problems, Promises, Services, Standards } from "@/components/site/sections";
import { Pricing } from "@/components/site/pricing";
import { Faq } from "@/components/site/faq";
import { LeadForm } from "@/components/site/lead-form";
import { Footer } from "@/components/site/footer";

const TITLE = "NRI Property Management in Bengaluru | Tenants, TDS, Tax & Repatriation";
const DESC = "One named manager for your Bengaluru home: tenant search, rent to NRO, TDS, Section 197, NRI ITR and 15CA/15CB repatriation — handled end to end.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero /><Countries /><Problems /><Difference /><Promises /><Services /><Pricing /><HowItWorks /><Standards /><Areas /><Founder /><Faq /><LeadForm />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
