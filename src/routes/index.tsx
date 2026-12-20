import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { WhyUs } from "@/components/site/WhyUs";
import { CaseStudies } from "@/components/site/CaseStudies";
import { Process } from "@/components/site/Process";
import { GlobalReach } from "@/components/site/GlobalReach";
import { Pricing } from "@/components/site/Pricing";
import { Testimonials } from "@/components/site/Testimonials";
import { ContactSection } from "@/components/site/ContactSection";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

const TITLE = "Ahirrao Labs — Web Development, Automation, Cloud & SEO Agency";
const DESC = "Ahirrao Labs is an international digital consultancy building premium websites, business automation, cloud databases and growth marketing for businesses in the USA, UK, Canada, Australia, Europe and India.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Ahirrao Labs",
          slogan: "Engineering Digital Excellence.",
          founder: { "@type": "Person", name: "Divyanshu Ahirrao" },
          areaServed: ["US", "GB", "CA", "AU", "EU", "IN"],
          description: DESC,
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-background">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <WhyUs />
        <CaseStudies />
        <Process />
        <GlobalReach />
        <Pricing />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
