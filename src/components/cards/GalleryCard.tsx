import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface GalleryCardProps {
  image: string;
  title: string;
  description: string;
  category?: string;
  tags?: string[];
}

export default function GalleryCard({
  image,
  title,
  description,
  category,
  tags,
}: GalleryCardProps) {
  return (
    <Card className="group overflow-hidden bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {category && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-[#d4af37] hover:bg-[#b8960c] text-[#0a1628] font-medium">
              {category}
            </Badge>
          </div>
        )}
        <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          {tags && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded text-white text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-[#0a1628] mb-2 group-hover:text-[#1a2744] transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed line-clamp-2">
          {description}
        </p>
        <div className="mt-4 flex items-center text-[#d4af37] font-medium text-sm group-hover:gap-2 transition-all">
          <span>Learn More</span>
          <svg
            className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"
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
        </div>
      </CardContent>
    </Card>
  );
}
