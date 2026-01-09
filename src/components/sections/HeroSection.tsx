import Image from "next/image";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  overlay?: boolean;
  height?: "full" | "large" | "medium";
  children?: React.ReactNode;
}

export default function HeroSection({
  title,
  subtitle,
  backgroundImage,
  overlay = true,
  height = "large",
  children,
}: HeroSectionProps) {
  const heightClasses = {
    full: "min-h-screen",
    large: "min-h-[70vh]",
    medium: "min-h-[50vh]",
  };

  return (
    <section
      className={`relative ${heightClasses[height]} flex items-center justify-center overflow-hidden`}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt={title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {overlay && (
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/95 via-[#0a1628]/80 to-[#0a1628]/60" />
        )}
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-40 h-40 bg-[#d4af37]/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 -right-20 w-60 h-60 bg-[#d4af37]/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <svg
          className="absolute bottom-0 left-0 w-full h-24 text-white"
          viewBox="0 0 1440 100"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <path d="M0,50 C360,100 1080,0 1440,50 L1440,100 L0,100 Z" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <span className="inline-block px-4 py-2 bg-[#d4af37]/20 border border-[#d4af37]/30 rounded-full text-[#d4af37] text-sm font-medium mb-6 backdrop-blur-sm">
            Rehoboth KFK Motors & Trading
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {title.split(" ").map((word, index) => (
              <span key={index}>
                {index === title.split(" ").length - 1 ? (
                  <span className="text-gradient">{word}</span>
                ) : (
                  <span>{word} </span>
                )}
              </span>
            ))}
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            {subtitle}
          </p>
          {children}
        </div>
      </div>

      {/* Scroll Indicator */}
      {height === "full" && (
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce z-10">
          <div className="w-8 h-12 rounded-full border-2 border-[#d4af37]/50 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-[#d4af37] rounded-full animate-pulse" />
          </div>
        </div>
      )}
    </section>
  );
}
