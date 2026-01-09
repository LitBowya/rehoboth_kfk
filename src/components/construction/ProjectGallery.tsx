import Image from "next/image";
import { SectionWrapper, SectionHeader } from "@/components/sections";
import { Badge } from "@/components/ui/badge";
import { constructionProjects } from "@/data/construction";
import { MapPin, CheckCircle, Clock, FileText } from "lucide-react";

const statusConfig: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  Completed: { icon: CheckCircle, color: "bg-green-500" },
  "In Progress": { icon: Clock, color: "bg-blue-500" },
  Planning: { icon: FileText, color: "bg-yellow-500" },
};

export default function ProjectGallery() {
  return (
    <SectionWrapper background="gradient">
      <SectionHeader
        badge="Portfolio"
        title="Featured Projects"
        subtitle="Explore our portfolio of successfully completed and ongoing construction projects across Ethiopia."
        light
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {constructionProjects.map((project, index) => {
          const StatusIcon = statusConfig[project.status]?.icon || CheckCircle;
          const statusColor =
            statusConfig[project.status]?.color || "bg-gray-500";

          return (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/80 via-transparent to-transparent" />

                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <Badge
                    className={`${statusColor} text-white font-medium flex items-center gap-1`}
                  >
                    <StatusIcon className="w-3 h-3" />
                    {project.status}
                  </Badge>
                </div>

                {/* Category */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-[#d4af37] text-[#0a1628] font-medium">
                    {project.category}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0a1628] mb-2 group-hover:text-[#1a2744] transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex items-center text-gray-500 text-sm">
                  <MapPin className="w-4 h-4 mr-2 text-[#d4af37]" />
                  {project.location}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
