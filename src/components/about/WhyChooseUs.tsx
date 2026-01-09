import { SectionWrapper, SectionHeader } from "@/components/sections";
import { FeatureCard } from "@/components/cards";
import {
  Award,
  Clock,
  Shield,
  Headphones,
  Wrench,
  Globe,
  Truck,
  BadgeCheck,
} from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Quality Assurance",
    description:
      "All our products undergo rigorous quality checks to ensure they meet the highest standards.",
  },
  {
    icon: Clock,
    title: "15+ Years Experience",
    description:
      "Decades of industry experience translates to expertise and reliability you can trust.",
  },
  {
    icon: Shield,
    title: "Warranty Protection",
    description:
      "Comprehensive warranty coverage on all vehicles and major spare parts for your peace of mind.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Our dedicated support team is available around the clock to assist with your needs.",
  },
  {
    icon: Wrench,
    title: "Expert Technicians",
    description:
      "Certified professionals with extensive training and experience in automotive services.",
  },
  {
    icon: Globe,
    title: "Wide Network",
    description:
      "Extensive supplier and partner network ensuring access to the best products and services.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description:
      "Efficient logistics network ensuring timely delivery of products across Ethiopia.",
  },
  {
    icon: BadgeCheck,
    title: "Certified Partner",
    description:
      "Official partnerships with leading automotive and equipment manufacturers worldwide.",
  },
];

export default function WhyChooseUs() {
  return (
    <SectionWrapper background="gradient">
      <SectionHeader
        badge="Why Choose Us"
        title="The Rehoboth KFK Advantage"
        subtitle="When you partner with us, you're choosing a company that puts your success first. Here's what sets us apart."
        light
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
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
