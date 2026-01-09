interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  background?: "white" | "light" | "dark" | "gradient";
  paddingY?: "small" | "medium" | "large";
}

export default function SectionWrapper({
  children,
  className = "",
  background = "white",
  paddingY = "large",
}: SectionWrapperProps) {
  const backgroundClasses = {
    white: "bg-white",
    light: "bg-gray-50",
    dark: "bg-[#0a1628]",
    gradient: "bg-gradient-to-br from-[#0a1628] via-[#1a2744] to-[#0a1628]",
  };

  const paddingClasses = {
    small: "py-12",
    medium: "py-16",
    large: "py-20 lg:py-28",
  };

  return (
    <section
      className={`${backgroundClasses[background]} ${paddingClasses[paddingY]} ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
