import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { SignatureCatches } from "@/components/sections/SignatureCatches";
import { Awards } from "@/components/sections/Awards";
import { GoodFor } from "@/components/sections/GoodFor";
import { VisitUs } from "@/components/sections/VisitUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <SignatureCatches />
      <Awards />
      <GoodFor />
      <VisitUs />
    </>
  );
}
