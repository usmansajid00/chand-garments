import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { NewArrivals } from "@/components/home/NewArrivals";
import { SeasonalHighlight } from "@/components/home/SeasonalHighlight";
import { CTASection } from "@/components/home/CTASection";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturedCategories />
        <WhyChooseUs />
        <NewArrivals />
        <SeasonalHighlight />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
