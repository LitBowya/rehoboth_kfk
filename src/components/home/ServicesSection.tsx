import Link from "next/link";
import { SectionWrapper, SectionHeader } from "@/components/sections";
import { ServiceCard } from "@/components/cards";
import {
  Car,
  Wrench,
  HardHat,
  Building2,
  Package,
  Handshake,
} from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Vehicle Sales",
    description:
      "Premium selection of new and pre-owned vehicles from trusted brands. SUVs, sedans, pickups, and more.",
    features: ["Wide selection", "Quality assured", "Competitive pricing"],
    href: "/cars",
  },
  {
    icon: Wrench,
    title: "Spare Parts",
    description:
      "Genuine and aftermarket spare parts for all major vehicle brands. Quality components you can trust.",
    features: ["OEM & aftermarket", "All brands", "Expert advice"],
    href: "/spare-parts",
  },
  {
    icon: HardHat,
    title: "Equipment Rentals",
    description:
      "Heavy machinery and construction equipment available for rent. Excavators, loaders, cranes, and more.",
    features: ["Well-maintained", "Flexible terms", "Operator support"],
    href: "/equipment-rentals",
  },
  {
    icon: Building2,
    title: "Construction Services",
    description:
      "Full-service construction solutions from residential to commercial and infrastructure projects.",
    features: ["End-to-end service", "Expert team", "Quality delivery"],
    href: "/building-construction",
  },
  {
    icon: Package,
    title: "General Trading",
    description:
      "Import, export, and distribution of building materials, industrial goods, and consumer products.",
    features: ["Import/Export", "Wholesale", "Reliable supply"],
    href: "/general-trading",
  },
  {
    icon: Handshake,
    title: "Business Solutions",
    description:
      "Tailored business solutions and consulting services for your commercial and industrial needs.",
    features: ["Custom solutions", "Partnership", "Long-term support"],
    href: "/contact",
  },
];

export default function ServicesSection() {
  return (
    <SectionWrapper background="light">
      <SectionHeader
        badge="Our Services"
        title="Comprehensive Business Solutions"
        subtitle="We offer a diverse range of products and services to meet your automotive, construction, and trading needs."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <Link key={service.title} href={service.href}>
            <ServiceCard
              icon={service.icon}
              title={service.title}
              description={service.description}
              features={service.features}
            />
          </Link>
        ))}
      </div>
    </SectionWrapper>
  );
}
