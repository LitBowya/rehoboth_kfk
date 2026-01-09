import Link from "next/link";
import { SectionWrapper, SectionHeader } from "@/components/sections";
import { GalleryCard } from "@/components/cards";
import { Button } from "@/components/ui/button";
import { equipment } from "@/data/equipment";
import { ArrowRight } from "lucide-react";

export default function FeaturedEquipment() {
  const featuredEquipment = equipment.slice(0, 3);

  return (
    <SectionWrapper background="gradient">
      <SectionHeader
        badge="Equipment Rentals"
        title="Heavy Machinery & Equipment"
        subtitle="Access our fleet of well-maintained construction equipment for your project needs. Flexible rental terms available."
        light
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {featuredEquipment.map((item) => (
          <GalleryCard
            key={item.id}
            image={item.image}
            title={item.title}
            description={item.description}
            category={item.category}
            tags={item.tags}
          />
        ))}
      </div>
      <div className="text-center">
        <Link href="/equipment-rentals">
          <Button
            size="lg"
            className="bg-gradient-to-r from-[#d4af37] to-[#b8960c] hover:from-[#f4d03f] hover:to-[#d4af37] text-[#0a1628] font-semibold px-8 py-6 rounded-xl shadow-lg transition-all duration-300 group"
          >
            Browse Equipment
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </SectionWrapper>
  );
}
