import { SectionWrapper, SectionHeader } from "@/components/sections";
import { ServiceCard } from "@/components/cards";
import { constructionServices } from "@/data/construction";
import {
  Building2,
  Home,
  Route,
  Mountain,
  Hammer,
  FileText,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Building2,
  Home,
  Route,
  Mountain,
  Hammer,
  FileText,
};

export default function ConstructionServices() {
  return (
    <SectionWrapper background="light">
      <SectionHeader
        badge="Our Services"
        title="Construction Expertise"
        subtitle="Comprehensive construction services from planning to completion. We bring your vision to life with quality craftsmanship."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {constructionServices.map((service) => {
          const IconComponent = iconMap[service.icon] || Building2;
          return (
            <ServiceCard
              key={service.id}
              icon={IconComponent}
              title={service.title}
              description={service.description}
              features={service.features}
            />
          );
        })}
      </div>
    </SectionWrapper>
  );
}
