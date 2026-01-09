import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  index = 0,
}: FeatureCardProps) {
  return (
    <div
      className={`group relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#d4af37]/30 hover:bg-white/10 transition-all duration-500 animate-fade-in-up stagger-${
        index + 1
      }`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#d4af37]/10 to-transparent" />
      </div>

      <div className="relative">
        {/* Icon Container */}
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#d4af37]/20 to-[#d4af37]/5 flex items-center justify-center mb-4 group-hover:from-[#d4af37] group-hover:to-[#b8960c] transition-all duration-500">
          <Icon className="w-7 h-7 text-[#d4af37] group-hover:text-[#0a1628] transition-colors duration-500" />
        </div>

        {/* Content */}
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#d4af37] transition-colors">
          {title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
