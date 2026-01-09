import { SectionWrapper, SectionHeader } from "@/components/sections";
import { FeatureCard } from "@/components/cards";
import { tradingCapabilities } from "@/data/trading";
import { Ship, Globe, Warehouse, Truck, type LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Ship,
  Globe,
  Warehouse,
  Truck,
};

export default function TradingCapabilities() {
  return (
    <SectionWrapper background="gradient">
      <SectionHeader
        badge="Our Capabilities"
        title="Trading Solutions"
        subtitle="End-to-end trading solutions from sourcing to delivery. We handle the complexity so you can focus on your business."
        light
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {tradingCapabilities.map((capability, index) => {
          const IconComponent = iconMap[capability.icon] || Globe;
          return (
            <FeatureCard
              key={capability.title}
              icon={IconComponent}
              title={capability.title}
              description={capability.description}
              index={index}
            />
          );
        })}
      </div>
    </SectionWrapper>
  );
}
