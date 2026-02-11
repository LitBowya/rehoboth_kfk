"use client";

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
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 -right-20 w-60 h-60 bg-primary/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />

        {/* Moving diagonal stripes */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, rgba(255,255,255,0.02) 0 2px, transparent 2px 40px)",
            animation: "moveBg 20s linear infinite",
          }}
        />

        {/* Floating icons/shapes */}
        <svg
          className="absolute -top-8 left-8 w-24 h-24 text-primary/40 opacity-95"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle
            cx="12"
            cy="12"
            r="5"
            fill="none"
            stroke="currentColor"
            className="animate-float-slow"
          />
        </svg>

        <svg
          className="absolute top-24 right-20 w-16 h-16 text-primary/30 opacity-90"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M12 2 L15 8 L22 9 L17 14 L18 21 L12 18 L6 21 L7 14 L2 9 L9 8 Z"
            className="animate-float-medium"
          />
        </svg>

        {/* Subtle floating particles */}
        <svg
          className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
        >
          <g fill="rgba(255,255,255,0.06)">
            <circle cx="50" cy="80" r="2">
              <animate
                attributeName="cy"
                dur="6s"
                values="80;60;80"
                repeatCount="indefinite"
              />
            </circle>
            <circle cx="200" cy="120" r="1.5">
              <animate
                attributeName="cy"
                dur="8s"
                values="120;100;120"
                repeatCount="indefinite"
              />
            </circle>
            <circle cx="400" cy="40" r="1.8">
              <animate
                attributeName="cy"
                dur="7s"
                values="40;20;40"
                repeatCount="indefinite"
              />
            </circle>
            <circle cx="600" cy="160" r="1.2">
              <animate
                attributeName="cy"
                dur="9s"
                values="160;140;160"
                repeatCount="indefinite"
              />
            </circle>
          </g>
          <g stroke="rgba(255,255,255,0.03)" strokeWidth="1">
            <g className="moving-lines">
              <line x1="0" y1="300" x2="800" y2="0" />
              <line x1="-200" y1="350" x2="600" y2="50" />
              <line x1="-400" y1="400" x2="400" y2="100" />
            </g>
          </g>
        </svg>

        <svg
          className="absolute bottom-0 left-0 w-full h-24 text-white"
          viewBox="0 0 1440 100"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <path d="M0,50 C360,100 1080,0 1440,50 L1440,100 L0,100 Z" />
        </svg>

        <style
          jsx
        >{`\n          @keyframes moveBg {\n            from { background-position: 0 0; }\n            to { background-position: -800px 800px; }\n          }\n          .animate-float-slow {\n            animation: floatUpDownSlow 6s ease-in-out infinite;\n          }\n          .animate-float-medium {\n            animation: floatUpDownMedium 5s ease-in-out infinite;\n          }\n          @keyframes floatUpDownSlow {\n            0% { transform: translateY(0px); }\n            50% { transform: translateY(-12px); }\n            100% { transform: translateY(0px); }\n          }\n          @keyframes floatUpDownMedium {\n            0% { transform: translateY(0px); }\n            50% { transform: translateY(-8px); }\n            100% { transform: translateY(0px); }\n          }\n          .moving-lines {\n            animation: moveLines 18s linear infinite;\n          }\n          @keyframes moveLines {\n            from { transform: translateX(0); }\n            to { transform: translateX(-400px); }\n          }\n        `}</style>
      </div>

      {/* Content: left text, right image */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
          <div className="animate-fade-in-up text-center md:text-left">
            <span className="inline-block px-4 py-2 bg-primary/20 border border-primary/30 rounded-full text-primary text-sm font-medium mb-6 backdrop-blur-sm">
              Rehoboth KFK Motors & Trading
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-dark mb-6 leading-tight">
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
            <p className="text-lg md:text-xl text-brand-dark max-w-3xl mx-auto md:mx-0 mb-8 leading-relaxed">
              {subtitle}
            </p>
            {children}
          </div>

          <div className="hidden md:block relative w-full h-80 md:h-[60vh] rounded-xl overflow-hidden">
            <Image
              src={backgroundImage}
              alt={title}
              fill
              className="object-cover"
              priority
              sizes="50vw"
            />
            {overlay && (
              <div className="absolute inset-0 bg-linear-to-r from-[#0a1628]/65 to-transparent" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
