import { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import CompanyOverview from "@/components/about/CompanyOverview";
import MissionValues from "@/components/about/MissionValues";
import WhyChooseUs from "@/components/about/WhyChooseUs";

export const metadata: Metadata = {
  title: "About Us | Rehoboth KFK Motors & Trading",
  description:
    "Learn about Rehoboth KFK Motors and Trading Enterprise - our history, mission, values, and commitment to excellence in Ethiopia.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <CompanyOverview />
      <MissionValues />
      <WhyChooseUs />
    </>
  );
}
