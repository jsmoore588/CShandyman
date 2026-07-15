import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ValueProposition from "@/components/sections/ValueProposition";
import ServicesGrid from "@/components/sections/ServicesGrid";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import ServiceAreaSection from "@/components/sections/ServiceAreaSection";
import FinalCta from "@/components/sections/FinalCta";
import { BUSINESS_CONFIG } from "@/lib/business";
import { getLocalBusinessSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `Mobile Mechanic in Mobile, AL`,
  description: `${BUSINESS_CONFIG.name} brings expert diagnostics and repair to your driveway, workplace, or the roadside in ${BUSINESS_CONFIG.serviceAreaLabel}.`,
};

export default function HomePage() {
  const localBusinessSchema = getLocalBusinessSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Hero />
      <ValueProposition />
      <ServicesGrid />
      <HowItWorks />
      <WhyChooseUs />
      <Testimonials />
      <ServiceAreaSection />
      <FinalCta />
    </>
  );
}
