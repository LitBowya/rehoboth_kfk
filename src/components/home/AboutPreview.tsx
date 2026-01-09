import Image from "next/image";
import Link from "next/link";
import { SectionWrapper } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Award, Users, Calendar, Target, ArrowRight } from "lucide-react";

const stats = [
  { icon: Calendar, value: "15+", label: "Years Experience" },
  { icon: Users, value: "5000+", label: "Happy Clients" },
  { icon: Award, value: "500+", label: "Projects Completed" },
  { icon: Target, value: "99%", label: "Client Satisfaction" },
];

export default function AboutPreview() {
  return (
    <SectionWrapper background="light">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Image Side */}
        <div className="relative">
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800"
              alt="Rehoboth KFK Office"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/50 to-transparent" />
          </div>
          {/* Floating Card */}
          <div className="absolute -bottom-6 -right-6 lg:right-auto lg:-left-6 bg-white rounded-2xl p-6 shadow-xl max-w-[280px]">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#b8960c] rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-[#0a1628]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0a1628]">15+</p>
                <p className="text-gray-500 text-sm">Years of Excellence</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm">
              Trusted partner in Ethiopia&apos;s automotive and construction
              industry.
            </p>
          </div>
        </div>

        {/* Content Side */}
        <div>
          <span className="inline-block px-4 py-2 bg-[#0a1628]/10 text-[#0a1628] rounded-full text-sm font-medium mb-4">
            About Our Company
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a1628] mb-6 leading-tight">
            Building Trust Through{" "}
            <span className="text-gradient">Quality & Service</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Rehoboth KFK Motors and Trading Enterprise has been a cornerstone of
            Ethiopia&apos;s automotive and construction industry for over 15
            years. We are committed to delivering exceptional products and
            services that exceed our clients&apos; expectations.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            Our diverse portfolio includes vehicle sales, genuine spare parts,
            equipment rentals, construction services, and general trading. With
            a dedicated team of professionals and a commitment to quality, we
            continue to grow as a trusted partner for businesses and individuals
            alike.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 p-4 rounded-xl bg-white shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-10 h-10 bg-[#0a1628]/10 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-xl font-bold text-[#0a1628]">
                    {stat.value}
                  </p>
                  <p className="text-gray-500 text-xs">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          <Link href="/about">
            <Button
              size="lg"
              className="bg-[#0a1628] hover:bg-[#1a2744] text-white px-8 py-6 rounded-xl shadow-lg transition-all duration-300 group"
            >
              Learn More About Us
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
