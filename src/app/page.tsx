import {
  HomeHero,
  ServicesSection,
  FeaturedCars,
  FeaturedEquipment,
  AboutPreview,
  CTASection,
} from "@/components/home";

export default function Home() {
  return (
    <>
      <HomeHero />
      <ServicesSection />
      <FeaturedCars />
      <AboutPreview />
      <FeaturedEquipment />
      <CTASection />
    </>
  );
}
