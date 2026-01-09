import { SectionWrapper } from "@/components/sections";

export default function LocationMap() {
  return (
    <SectionWrapper background="gradient" paddingY="medium">
      <div className="text-center mb-12">
        <span className="inline-block px-4 py-2 bg-[#d4af37]/20 text-[#d4af37] rounded-full text-sm font-medium mb-4 border border-[#d4af37]/30">
          Our Location
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Visit Our <span className="text-gradient">Office</span>
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto">
          We&apos;re located in the heart of Addis Ababa. Stop by to explore our
          showroom and meet our team in person.
        </p>
      </div>

      {/* Map Container */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div className="aspect-[16/9] md:aspect-[21/9] bg-[#1a2744] relative">
          {/* Placeholder for actual map integration */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126093.81350821156!2d38.6894685!3d8.9806034!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef5ab402d%3A0x8467b6b037a24d49!2sAddis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2sus!4v1635000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0, position: "absolute", top: 0, left: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Rehoboth KFK Location"
          />

          {/* Overlay with Address */}
          <div className="absolute bottom-6 left-6 right-6 md:right-auto">
            <div className="bg-white rounded-xl p-6 shadow-xl max-w-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#b8960c] rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-[#0a1628]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-[#0a1628] mb-1">
                    Rehoboth KFK Motors
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Bole Sub City, Addis Ababa
                    <br />
                    Ethiopia
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#d4af37] text-sm font-medium mt-2 inline-flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Get Directions
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
