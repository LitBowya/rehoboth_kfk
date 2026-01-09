import { Card, CardContent } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features?: string[];
  variant?: "light" | "dark";
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  features,
  variant = "light",
}: ServiceCardProps) {
  const isDark = variant === "dark";

  return (
    <Card
      className={`group relative overflow-hidden border-0 transition-all duration-500 card-hover ${
        isDark
          ? "bg-[#1a2744] hover:bg-[#2a3f5f]"
          : "bg-white shadow-lg hover:shadow-2xl"
      }`}
    >
      {/* Decorative Corner */}
      <div
        className={`absolute top-0 right-0 w-24 h-24 transform translate-x-8 -translate-y-8 rounded-full ${
          isDark ? "bg-[#d4af37]/10" : "bg-[#0a1628]/5"
        } group-hover:scale-150 transition-transform duration-700`}
      />

      <CardContent className="relative p-8">
        {/* Icon */}
        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 ${
            isDark
              ? "bg-[#d4af37]/20 group-hover:bg-[#d4af37]"
              : "bg-gradient-to-br from-[#0a1628] to-[#1a2744] group-hover:from-[#d4af37] group-hover:to-[#b8960c]"
          }`}
        >
          <Icon
            className={`w-8 h-8 transition-colors duration-500 ${
              isDark
                ? "text-[#d4af37] group-hover:text-[#0a1628]"
                : "text-white group-hover:text-[#0a1628]"
            }`}
          />
        </div>

        {/* Content */}
        <h3
          className={`text-xl font-bold mb-3 ${
            isDark ? "text-white" : "text-[#0a1628]"
          }`}
        >
          {title}
        </h3>
        <p
          className={`leading-relaxed mb-4 ${
            isDark ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {description}
        </p>

        {/* Features List */}
        {features && features.length > 0 && (
          <ul className="space-y-2">
            {features.map((feature, index) => (
              <li
                key={index}
                className={`flex items-center gap-2 text-sm ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`}
              >
                <svg
                  className="w-4 h-4 text-[#d4af37] flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* Hover Arrow */}
        <div
          className={`mt-6 flex items-center font-medium text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 ${
            isDark ? "text-[#d4af37]" : "text-[#0a1628]"
          }`}
        >
          <span>Explore</span>
          <svg
            className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </div>
      </CardContent>
    </Card>
  );
}
