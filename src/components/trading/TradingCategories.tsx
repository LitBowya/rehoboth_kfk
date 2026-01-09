import Image from "next/image";
import { SectionWrapper, SectionHeader } from "@/components/sections";
import { tradingCategories } from "@/data/trading";
import { Layers, Settings, Wheat, Zap, Fuel, ShoppingBag } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Settings,
  Wheat,
  Zap,
  Fuel,
  ShoppingBag,
};

export default function TradingCategories() {
  return (
    <SectionWrapper background="light">
      <SectionHeader
        badge="Product Categories"
        title="What We Trade"
        subtitle="We deal in a diverse range of products to serve various industries and sectors across Ethiopia and beyond."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tradingCategories.map((category, index) => {
          const IconComponent = iconMap[category.icon] || Layers;

          return (
            <div
              key={category.id}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Header */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/80 via-[#0a1628]/20 to-transparent" />

                {/* Icon Badge */}
                <div className="absolute bottom-4 left-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#d4af37] to-[#b8960c] rounded-xl flex items-center justify-center shadow-lg">
                    <IconComponent className="w-7 h-7 text-[#0a1628]" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0a1628] mb-3 group-hover:text-[#1a2744] transition-colors">
                  {category.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {category.description}
                </p>

                {/* Items List */}
                <div className="flex flex-wrap gap-2">
                  {category.items.slice(0, 4).map((item, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-[#0a1628]/5 text-[#0a1628] text-xs rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                  {category.items.length > 4 && (
                    <span className="px-3 py-1 bg-[#d4af37]/20 text-[#d4af37] text-xs rounded-full font-medium">
                      +{category.items.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
