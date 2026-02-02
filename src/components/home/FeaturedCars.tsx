import Link from "next/link";
import { SectionWrapper, SectionHeader } from "@/components/sections";
import { GalleryCard } from "@/components/cards";
import { Button } from "@/components/ui/button";
import { cars } from "@/data/cars";
import { ArrowRight } from "lucide-react";

export default function FeaturedCars() {
  const featuredCars = cars.slice(0, 3);

  return (
    <SectionWrapper background="white">
      <SectionHeader
        badge="Featured Vehicles"
        title="Premium Cars Collection"
        subtitle="Discover our hand-picked selection of quality vehicles, ranging from luxury sedans to rugged SUVs and reliable pickups."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {featuredCars.map((car) => (
          <GalleryCard
            key={car.id}
            image={car.image}
            title={car.title}
            description={car.description}
            category={car.category}
            tags={car.tags}
          />
        ))}
      </div>
      <div className="text-center">
        <Link href="/cars">
          <Button
            size="lg"
            className="bg-brand-primary hover:bg-brand-secondary text-white px-8 py-6 rounded-xl shadow-lg transition-all duration-300 group"
          >
            View All Vehicles
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </SectionWrapper>
  );
}
