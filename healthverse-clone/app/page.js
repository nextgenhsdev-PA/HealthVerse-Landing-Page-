import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturesGrid from "@/components/FeaturesGrid";
import AIReviewShowcase from "@/components/AIReviewShowcase";
import CommunitySection from "@/components/CommunitySection";
import TelemedicineGroups from "@/components/TelemedicineGroups";
import Pricing from "@/components/Pricing";
import CTAFooter from "@/components/CTAFooter";

export default function Home() {
  return (
    <main className="bg-navy-950">
      <Navbar />
      <Hero />
      <FeaturesGrid />
      <AIReviewShowcase />
      <CommunitySection />
      <TelemedicineGroups />
      <Pricing />
      <CTAFooter />
    </main>
  );
}
