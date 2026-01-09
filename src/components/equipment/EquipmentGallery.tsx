"use client";

import { useState } from "react";
import { SectionWrapper, SectionHeader } from "@/components/sections";
import { GalleryCard } from "@/components/cards";
import { Button } from "@/components/ui/button";
import { equipment, equipmentCategories } from "@/data/equipment";

export default function EquipmentGallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredEquipment =
    activeCategory === "All"
      ? equipment
      : equipment.filter((item) => item.category === activeCategory);

  return (
    <SectionWrapper background="light">
      <SectionHeader
        badge="Equipment Fleet"
        title="Available for Rent"
        subtitle="Our well-maintained fleet of construction equipment is ready for your project. All equipment comes with maintenance support."
      />

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {equipmentCategories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-6 transition-all duration-300 ${
              activeCategory === category
                ? "bg-gradient-to-r from-[#d4af37] to-[#b8960c] text-[#0a1628] border-0 shadow-lg"
                : "border-[#0a1628]/20 text-[#0a1628] hover:border-[#d4af37] hover:bg-[#d4af37]/10"
            }`}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredEquipment.map((item, index) => (
          <div
            key={item.id}
            className="animate-fade-in-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <GalleryCard
              image={item.image}
              title={item.title}
              description={item.description}
              category={item.category}
              tags={item.tags}
            />
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredEquipment.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">
            No equipment found in this category.
          </p>
          <Button
            variant="outline"
            onClick={() => setActiveCategory("All")}
            className="mt-4"
          >
            View All Equipment
          </Button>
        </div>
      )}
    </SectionWrapper>
  );
}
