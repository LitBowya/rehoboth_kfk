import Image from "next/image";
import { SectionWrapper } from "@/components/sections";
import { StatCard } from "@/components/cards";
import { Calendar, Users, Award, Target, Truck, Globe } from "lucide-react";

const stats = [
  {
    value: "15+",
    label: "Years of Excellence",
    icon: <Calendar className="w-6 h-6 text-[#d4af37]" />,
  },
  {
    value: "5000+",
    label: "Satisfied Clients",
    icon: <Users className="w-6 h-6 text-[#d4af37]" />,
  },
  {
    value: "500+",
    label: "Projects Completed",
    icon: <Award className="w-6 h-6 text-[#d4af37]" />,
  },
  {
    value: "99%",
    label: "Client Satisfaction",
    icon: <Target className="w-6 h-6 text-[#d4af37]" />,
  },
];

export default function CompanyOverview() {
  return (
    <SectionWrapper background="white">
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
        {/* Content */}
        <div className="order-2 lg:order-1">
          <span className="inline-block px-4 py-2 bg-[#0a1628]/10 text-[#0a1628] rounded-full text-sm font-medium mb-4">
            Our Story
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a1628] mb-6">
            A Legacy of <span className="text-gradient">Trust & Quality</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Rehoboth KFK Motors and Trading Enterprise was founded with a vision
            to become Ethiopia&apos;s most trusted partner for automotive,
            construction, and trading solutions. Over the past 15 years, we have
            grown from a small vehicle dealership to a diversified enterprise
            serving thousands of clients across the nation.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our journey has been marked by an unwavering commitment to quality,
            customer satisfaction, and continuous improvement. Today, we operate
            across multiple sectors including vehicle sales, spare parts
            distribution, equipment rentals, building and construction services,
            and general trading.
          </p>
          <p className="text-gray-600 leading-relaxed">
            With a team of dedicated professionals and a network of trusted
            partners, we continue to expand our capabilities while maintaining
            the personal touch and attention to detail that has been our
            hallmark since day one.
          </p>
        </div>

        {/* Image */}
        <div className="order-1 lg:order-2 relative">
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800"
              alt="Rehoboth KFK Team"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {/* Accent Card */}
          <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-[#d4af37] to-[#b8960c] rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#0a1628] rounded-xl flex items-center justify-center">
                <Truck className="w-7 h-7 text-[#d4af37]" />
              </div>
              <div>
                <p className="text-[#0a1628] font-bold text-2xl">1000+</p>
                <p className="text-[#0a1628]/70 text-sm">Vehicles Delivered</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#0a1628] via-[#1a2744] to-[#0a1628] p-8 md:p-12 overflow-hidden">
        {/* Decorative */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#d4af37]/10 rounded-full blur-3xl" />

        <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
