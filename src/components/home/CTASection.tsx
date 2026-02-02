import Link from "next/link";
import Image from "next/image";
import { SectionWrapper } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";

export default function CTASection() {
  return (
    <SectionWrapper background="white" paddingY="large">
      <div className="relative overflow-hidden rounded-3xl bg-lineer-to-br from-brand-dark via-[#1a2744] to-brand-dark p-8 md:p-12 lg:p-16">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg
            className="w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <pattern
              id="grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="0.5" fill="white" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Decorative Blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />

        <div className="relative grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium mb-6 border border-primary/30">
              Get Started Today
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold textbrand-dark mb-6 leading-tight">
              Ready to Partner with{" "}
              <span className="text-gradient">Excellence?</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Whether you&apos;re looking for vehicles, spare parts, equipment
              rentals, or construction services, our team is ready to help you
              find the perfect solution for your needs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary-light text-brand-dark font-semibold px-8 py-6 rounded-xl shadow-lg transition-all duration-300 group"
                >
                  Contact Us
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/cars">
                <Button
                  size="lg"
                  variant="outline"
                  className=" text-shadow-brand-dark cursor-pointer hover:bg-white/10 border-primary px-8 py-6 rounded-xl transition-all duration-300"
                >
                  Browse Products
                </Button>
              </Link>
            </div>

            {/* Contact Info */}
            <div className="grid  gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-brand-dark text-sm font-medium">Call Us</p>
                  <p className="text-gray-600 text-xs">
                    0599606001 / 0554068831
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-brand-dark text-sm font-medium">
                    Email Us
                  </p>
                  <p className="text-gray-600 text-xs">
                    rehobothkfkcompanyltd26@gmail.com
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-brand-dark text-sm font-medium">
                    Visit Us
                  </p>
                  <p className="text-gray-600 text-xs">Dansoman Accra. Ghana</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative hidden lg:block">
            <div className="relative h-[450px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
                alt="Contact Rehoboth KFK"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-brand-dark/50 to-transparent" />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-4 -left-4 bg-primary rounded-2xl p-6 shadow-xl">
              <p className="text-brand-dark font-bold text-2xl">24/7</p>
              <p className="text-brand-dark/70 text-sm">Support Available</p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
