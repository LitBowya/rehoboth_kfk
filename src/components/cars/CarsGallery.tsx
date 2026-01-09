"use client";

import { useState } from "react";
import { SectionWrapper, SectionHeader } from "@/components/sections";
import { GalleryCard } from "@/components/cards";
import { Button } from "@/components/ui/button";
import { cars, carCategories } from "@/data/cars";

export default function CarsGallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCars =
    activeCategory === "All"
      ? cars
      : cars.filter((car) => car.category === activeCategory);

  return (
    <SectionWrapper background="light">
      <SectionHeader
        badge="Our Inventory"
        title="Browse Our Vehicles"
        subtitle="Quality vehicles carefully selected for performance, reliability, and value. Each vehicle undergoes thorough inspection."
      />

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {carCategories.map((category) => (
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
        {filteredCars.map((car, index) => (
          <div
            key={car.id}
            className="animate-fade-in-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <GalleryCard
              image={car.image}
              title={car.title}
              description={car.description}
              category={car.category}
              tags={car.tags}
            />
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredCars.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">
            No vehicles found in this category.
          </p>
          <Button
            variant="outline"
            onClick={() => setActiveCategory("All")}
            className="mt-4"
          >
            View All Vehicles
          </Button>
        </div>
      )}
    </SectionWrapper>
  );
}
