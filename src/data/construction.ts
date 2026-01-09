export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Project {
  id: string;
  image: string;
  title: string;
  description: string;
  category: string;
  location: string;
  status: string;
}

export const constructionServices: Service[] = [
  {
    id: "1",
    title: "Commercial Building Construction",
    description:
      "Full-service commercial construction including office buildings, retail spaces, and industrial facilities.",
    icon: "Building2",
    features: [
      "Design-build services",
      "Project management",
      "Quality assurance",
      "Timely delivery",
    ],
  },
  {
    id: "2",
    title: "Residential Construction",
    description:
      "Custom home building and residential development projects with attention to detail and quality craftsmanship.",
    icon: "Home",
    features: [
      "Custom home design",
      "Renovation services",
      "Interior finishing",
      "Landscape integration",
    ],
  },
  {
    id: "3",
    title: "Infrastructure Development",
    description:
      "Roads, bridges, and civil infrastructure projects supporting urban and rural development.",
    icon: "Route",
    features: [
      "Road construction",
      "Bridge building",
      "Drainage systems",
      "Utility installation",
    ],
  },
  {
    id: "4",
    title: "Site Preparation & Earthworks",
    description:
      "Land clearing, excavation, grading, and site preparation for all types of construction projects.",
    icon: "Mountain",
    features: [
      "Land clearing",
      "Excavation services",
      "Grading & leveling",
      "Foundation preparation",
    ],
  },
  {
    id: "5",
    title: "Renovation & Remodeling",
    description:
      "Building renovation, restoration, and remodeling services for commercial and residential properties.",
    icon: "Hammer",
    features: [
      "Structural repairs",
      "Interior renovation",
      "Exterior upgrades",
      "Historic restoration",
    ],
  },
  {
    id: "6",
    title: "Project Consulting",
    description:
      "Expert consulting services for construction planning, cost estimation, and project feasibility studies.",
    icon: "FileText",
    features: [
      "Feasibility studies",
      "Cost estimation",
      "Project planning",
      "Risk assessment",
    ],
  },
];

export const constructionProjects: Project[] = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
    title: "Addis Business Tower",
    description:
      "20-story commercial office building in the heart of Addis Ababa business district.",
    category: "Commercial",
    location: "Addis Ababa, Ethiopia",
    status: "Completed",
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800",
    title: "Highway Extension Project",
    description:
      "50km highway extension connecting major industrial zones to the capital city.",
    category: "Infrastructure",
    location: "Oromia Region",
    status: "In Progress",
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    title: "Residential Complex",
    description:
      "Modern residential development featuring 120 luxury apartments with amenities.",
    category: "Residential",
    location: "Bole, Addis Ababa",
    status: "Completed",
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800",
    title: "Industrial Warehouse",
    description:
      "Large-scale warehouse facility for logistics and manufacturing operations.",
    category: "Industrial",
    location: "Dire Dawa",
    status: "Completed",
  },
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800",
    title: "Water Treatment Plant",
    description:
      "Municipal water treatment facility serving over 100,000 residents.",
    category: "Infrastructure",
    location: "Hawassa",
    status: "In Progress",
  },
  {
    id: "6",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
    title: "Shopping Mall Development",
    description:
      "Multi-level shopping center with entertainment facilities and parking structure.",
    category: "Commercial",
    location: "Addis Ababa",
    status: "Planning",
  },
];
