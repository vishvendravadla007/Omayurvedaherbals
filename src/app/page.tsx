import { BrandIntro } from "@/components/home/brand-intro";
import { CategoryGrid } from "@/components/home/category-grid";
import { ContactSection } from "@/components/home/contact-section";
import { FeaturedProducts } from "@/components/home/featured-products";
import { Hero } from "@/components/home/hero";
import { Spotlight } from "@/components/home/spotlight";
import { WhyChooseUs } from "@/components/home/why-choose-us";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <CategoryGrid />
      <FeaturedProducts />
      <WhyChooseUs />
      <Spotlight />
      <ContactSection />
    </>
  );
}
