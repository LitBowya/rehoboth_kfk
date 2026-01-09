interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  badge,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={`${centered ? "text-center" : ""} mb-12 lg:mb-16`}>
      {badge && (
        <span
          className={`inline-block px-4 py-2 rounded-full text-sm font-medium mb-4 ${
            light
              ? "bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/30"
              : "bg-[#0a1628]/10 text-[#0a1628] border border-[#0a1628]/20"
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
          light ? "text-white" : "text-[#0a1628]"
        }`}
      >
        {title.split(" ").map((word, index) => (
          <span key={index}>
            {index === Math.floor(title.split(" ").length / 2) ? (
              <span className="text-gradient">{word} </span>
            ) : (
              <span>{word} </span>
            )}
          </span>
        ))}
      </h2>
      {subtitle && (
        <p
          className={`text-lg max-w-3xl ${centered ? "mx-auto" : ""} ${
            light ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
