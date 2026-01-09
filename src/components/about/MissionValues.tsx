import { SectionWrapper, SectionHeader } from "@/components/sections";
import { Target, Eye, Heart, Shield, Users, Zap } from "lucide-react";

const missionVision = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To provide exceptional products and services that exceed our clients' expectations, while contributing to the growth and development of Ethiopia's economy through innovation, integrity, and excellence.",
    color: "from-[#d4af37] to-[#b8960c]",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be Ethiopia's most trusted and preferred partner for automotive, construction, and trading solutions, recognized for our quality, reliability, and commitment to customer success.",
    color: "from-[#0a1628] to-[#1a2744]",
  },
];

const values = [
  {
    icon: Shield,
    title: "Integrity",
    description:
      "We conduct our business with honesty, transparency, and ethical standards in all our dealings.",
  },
  {
    icon: Heart,
    title: "Customer Focus",
    description:
      "Our clients are at the heart of everything we do. We strive to understand and exceed their expectations.",
  },
  {
    icon: Zap,
    title: "Excellence",
    description:
      "We pursue excellence in all aspects of our operations, from product quality to service delivery.",
  },
  {
    icon: Users,
    title: "Teamwork",
    description:
      "We believe in the power of collaboration and work together to achieve shared goals.",
  },
];

export default function MissionValues() {
  return (
    <SectionWrapper background="light">
      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-8 mb-20">
        {missionVision.map((item) => (
          <div
            key={item.title}
            className="relative overflow-hidden rounded-2xl p-8 md:p-10 bg-white shadow-xl hover:shadow-2xl transition-all duration-300 group"
          >
            {/* Decorative Corner */}
            <div
              className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.color} opacity-10 transform translate-x-8 -translate-y-8 rounded-full group-hover:scale-150 transition-transform duration-700`}
            />

            <div
              className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 shadow-lg`}
            >
              <item.icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-[#0a1628] mb-4">
              {item.title}
            </h3>
            <p className="text-gray-600 leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>

      {/* Core Values */}
      <SectionHeader
        badge="Our Foundation"
        title="Core Values That Guide Us"
        subtitle="These fundamental principles shape our culture, guide our decisions, and define who we are as a company."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {values.map((value, index) => (
          <div
            key={value.title}
            className="relative p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100 hover:border-[#d4af37]/20"
          >
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0a1628] to-[#1a2744] flex items-center justify-center mb-4 group-hover:from-[#d4af37] group-hover:to-[#b8960c] transition-all duration-500">
              <value.icon className="w-7 h-7 text-white group-hover:text-[#0a1628] transition-colors duration-500" />
            </div>
            <h4 className="text-xl font-bold text-[#0a1628] mb-2">
              {value.title}
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              {value.description}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
