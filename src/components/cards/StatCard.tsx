import Image from "next/image";

interface StatCardProps {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export function StatCard({ value, label, icon }: StatCardProps) {
  return (
    <div className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#d4af37]/30 transition-all duration-300 group">
      {icon && (
        <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-[#d4af37]/20 flex items-center justify-center group-hover:bg-[#d4af37] transition-colors duration-300">
          {icon}
        </div>
      )}
      <p className="text-3xl md:text-4xl font-bold text-[#d4af37] mb-2">
        {value}
      </p>
      <p className="text-gray-400 text-sm">{label}</p>
    </div>
  );
}

interface TeamCardProps {
  image: string;
  name: string;
  role: string;
}

export function TeamCard({ image, name, role }: TeamCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl">
      <div className="relative h-80">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/20 to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-xl font-bold text-white mb-1">{name}</h3>
        <p className="text-[#d4af37] text-sm">{role}</p>
      </div>
    </div>
  );
}

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  image?: string;
}

export function TestimonialCard({
  quote,
  author,
  role,
  image,
}: TestimonialCardProps) {
  return (
    <div className="relative p-8 rounded-2xl bg-white shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
      {/* Quote Icon */}
      <svg
        className="absolute top-6 right-6 w-12 h-12 text-[#d4af37]/20"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
      </svg>

      <p className="text-gray-600 leading-relaxed mb-6 relative z-10">
        {quote}
      </p>

      <div className="flex items-center gap-4">
        {image ? (
          <div className="relative w-12 h-12 rounded-full overflow-hidden">
            <Image
              src={image}
              alt={author}
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>
        ) : (
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8960c] flex items-center justify-center">
            <span className="text-[#0a1628] font-bold">{author[0]}</span>
          </div>
        )}
        <div>
          <p className="font-bold text-[#0a1628]">{author}</p>
          <p className="text-gray-500 text-sm">{role}</p>
        </div>
      </div>
    </div>
  );
}
