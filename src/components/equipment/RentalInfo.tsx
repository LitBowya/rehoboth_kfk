import { SectionWrapper, SectionHeader } from "@/components/sections";
import { FeatureCard } from "@/components/cards";
import { Clock, Shield, Wrench, Phone, FileCheck, Truck } from "lucide-react";

const rentalFeatures = [
  {
    icon: Clock,
    title: "Flexible Terms",
    description:
      "Daily, weekly, or monthly rental options to suit your project timeline and budget.",
  },
  {
    icon: Shield,
    title: "Fully Insured",
    description:
      "All equipment comes with comprehensive insurance coverage for your peace of mind.",
  },
  {
    icon: Wrench,
    title: "Maintenance Included",
    description:
      "Regular maintenance and repairs are handled by our expert technicians.",
  },
  {
    icon: Phone,
    title: "24/7 Support",
    description:
      "Round-the-clock technical support to keep your project running smoothly.",
  },
  {
    icon: FileCheck,
    title: "Easy Documentation",
    description:
      "Simple rental process with minimal paperwork and quick approval.",
  },
  {
    icon: Truck,
    title: "Delivery & Pickup",
    description:
      "Equipment delivery and pickup services available across major locations.",
  },
];

export default function RentalInfo() {
  return (
    <SectionWrapper background="gradient">
      <SectionHeader
        badge="Rental Services"
        title="Why Rent From Us"
        subtitle="We make equipment rental simple, reliable, and cost-effective for your construction projects."
        light
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {rentalFeatures.map((feature, index) => (
          <FeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            index={index}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
