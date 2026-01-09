import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/sections";
import { ArrowRight, Phone } from "lucide-react";

export default function HomeHero() {
  return (
    <HeroSection
      title="Your Trusted Partner for Excellence"
      subtitle="From premium vehicles and genuine spare parts to construction services and general trading, Rehoboth KFK Motors & Trading Enterprise delivers quality solutions across multiple industries."
      backgroundImage="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1920"
      height="full"
    >
      <div
        className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
        style={{ animationDelay: "0.3s" }}
      >
        <Link href="/cars">
          <Button
            size="lg"
            className="bg-gradient-to-r from-[#d4af37] to-[#b8960c] hover:from-[#f4d03f] hover:to-[#d4af37] text-[#0a1628] font-semibold px-8 py-6 rounded-xl shadow-lg hover:shadow-[#d4af37]/30 transition-all duration-300 group"
          >
            Explore Our Collection
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
        <Link href="/contact">
          <Button
            size="lg"
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10 hover:border-[#d4af37] px-8 py-6 rounded-xl transition-all duration-300"
          >
            <Phone className="mr-2 w-5 h-5" />
            Contact Us
          </Button>
        </Link>
      </div>
    </HeroSection>
  );
}
