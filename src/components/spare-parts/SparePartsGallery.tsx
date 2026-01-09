"use client";

import { useState } from "react";
import { SectionWrapper, SectionHeader } from "@/components/sections";
import { GalleryCard } from "@/components/cards";
import { Button } from "@/components/ui/button";
import { spareParts, sparePartCategories } from "@/data/spare-parts";

export default function SparePartsGallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredParts =
    activeCategory === "All"
      ? spareParts
      : spareParts.filter((part) => part.category === activeCategory);

  return (
    <SectionWrapper background="light">
      <SectionHeader
        badge="Parts Catalog"
        title="Browse Spare Parts"
        subtitle="Extensive inventory of quality spare parts for all major vehicle makes and models. OEM and aftermarket options available."
      />

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {sparePartCategories.map((category) => (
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
        {filteredParts.map((part, index) => (
          <div
            key={part.id}
            className="animate-fade-in-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <GalleryCard
              image={part.image}
              title={part.title}
              description={part.description}
              category={part.category}
              tags={part.tags}
            />
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredParts.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">
            No parts found in this category.
          </p>
          <Button
            variant="outline"
            onClick={() => setActiveCategory("All")}
            className="mt-4"
          >
            View All Parts
          </Button>
        </div>
      )}
    </SectionWrapper>
  );
}
