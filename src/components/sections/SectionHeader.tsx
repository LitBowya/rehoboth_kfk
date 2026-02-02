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
              ? "bg-primary/20 text-primary border border-primary/30"
              : "bg-brand-primary/10 text-brand-primary border border-brand-primary/20"
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
          light ? "text-white" : "text-brand-primary"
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
