export interface SparePart {
  id: string;
  image: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  compatibility?: string;
}

export const spareParts: SparePart[] = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800",
    title: "High-Performance Brake Pads",
    description:
      "Premium ceramic brake pads offering superior stopping power and reduced dust for extended service life.",
    category: "Brakes",
    tags: ["Ceramic", "Low Dust", "Performance"],
    compatibility: "Toyota, Lexus, Honda",
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
    title: "Engine Oil Filter Kit",
    description:
      "Complete oil filter set with OEM-quality components for optimal engine protection and performance.",
    category: "Engine",
    tags: ["OEM Quality", "Complete Kit", "Universal"],
    compatibility: "Multiple brands",
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800",
    title: "All-Terrain Tires",
    description:
      "Durable off-road tires with aggressive tread pattern for maximum traction in any condition.",
    category: "Tires",
    tags: ["All-Terrain", "Durable", "265/70R17"],
    compatibility: "SUV & 4x4 vehicles",
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800",
    title: "LED Headlight Assembly",
    description:
      "Modern LED headlight upgrade kit with improved visibility and energy efficiency.",
    category: "Lighting",
    tags: ["LED", "Plug & Play", "6000K"],
    compatibility: "Universal fit",
  },
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
    title: "Suspension Shock Absorbers",
    description:
      "Heavy-duty shock absorbers designed for improved ride comfort and vehicle stability.",
    category: "Suspension",
    tags: ["Heavy Duty", "Gas Filled", "OEM Spec"],
    compatibility: "Toyota Land Cruiser",
  },
  {
    id: "6",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800",
    title: "Alternator Assembly",
    description:
      "High-output alternator with enhanced durability for reliable electrical system performance.",
    category: "Electrical",
    tags: ["High Output", "Rebuilt", "Warranty"],
    compatibility: "Nissan, Toyota",
  },
  {
    id: "7",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    title: "Radiator Cooling System",
    description:
      "Aluminum core radiator with improved cooling capacity for demanding conditions.",
    category: "Cooling",
    tags: ["Aluminum Core", "High Capacity", "Direct Fit"],
    compatibility: "Various models",
  },
  {
    id: "8",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800",
    title: "Clutch Kit Complete",
    description:
      "Full clutch replacement kit including pressure plate, disc, and release bearing.",
    category: "Transmission",
    tags: ["Complete Kit", "OEM Quality", "Manual"],
    compatibility: "Toyota Hilux",
  },
  {
    id: "9",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800",
    title: "Air Filter System",
    description:
      "High-flow air filter for improved engine breathing and increased horsepower.",
    category: "Engine",
    tags: ["High Flow", "Reusable", "Performance"],
    compatibility: "Universal",
  },
];

export const sparePartCategories = [
  "All",
  "Engine",
  "Brakes",
  "Suspension",
  "Electrical",
  "Tires",
  "Lighting",
  "Cooling",
  "Transmission",
];
