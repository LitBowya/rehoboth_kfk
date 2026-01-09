export interface Equipment {
  id: string;
  image: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  specifications?: string[];
}

export const equipment: Equipment[] = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1580901369227-308f6f40bdeb?w=800",
    title: "Caterpillar Excavator",
    description:
      "Heavy-duty excavator for large-scale earthmoving, demolition, and construction projects.",
    category: "Excavators",
    tags: ["CAT 320", "Hydraulic", "30 Ton"],
    specifications: [
      "30-ton operating weight",
      "Fuel-efficient engine",
      "Advanced hydraulics",
    ],
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800",
    title: "Wheel Loader",
    description:
      "Versatile wheel loader for material handling, loading trucks, and site preparation work.",
    category: "Loaders",
    tags: ["5-Ton Capacity", "Articulated", "4WD"],
    specifications: [
      "5-ton lift capacity",
      "360° visibility",
      "Quick attach bucket",
    ],
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1621922688758-ef0f0d276b05?w=800",
    title: "Mobile Crane",
    description:
      "All-terrain mobile crane for heavy lifting operations at construction and industrial sites.",
    category: "Cranes",
    tags: ["50 Ton", "All-Terrain", "Telescopic"],
    specifications: [
      "50-ton lifting capacity",
      "42m boom reach",
      "Outrigger system",
    ],
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800",
    title: "Bulldozer D8",
    description:
      "Powerful bulldozer for land clearing, grading, and heavy pushing applications.",
    category: "Bulldozers",
    tags: ["CAT D8", "Track Type", "Ripper Equipped"],
    specifications: [
      "38-ton operating weight",
      "Single shank ripper",
      "VPAT blade",
    ],
  },
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800",
    title: "Concrete Mixer Truck",
    description:
      "Ready-mix concrete delivery truck with 8 cubic meter drum capacity.",
    category: "Trucks",
    tags: ["8m³ Drum", "Hydraulic", "Self-Loading"],
    specifications: ["8m³ capacity", "Hydraulic chute", "GPS tracked"],
  },
  {
    id: "6",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800",
    title: "Backhoe Loader",
    description:
      "Multi-purpose machine combining loader and backhoe for versatile construction tasks.",
    category: "Loaders",
    tags: ["JCB 3CX", "4WD", "Versatile"],
    specifications: ["4.4m dig depth", "4-in-1 bucket", "Pilot controls"],
  },
  {
    id: "7",
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800",
    title: "Road Roller",
    description:
      "Vibratory compactor for asphalt and soil compaction in road construction projects.",
    category: "Compaction",
    tags: ["10 Ton", "Vibratory", "Tandem"],
    specifications: [
      "10-ton weight",
      "Dual frequency vibration",
      "Water spray system",
    ],
  },
  {
    id: "8",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800",
    title: "Dump Truck",
    description:
      "Heavy-duty dump truck for transporting bulk materials at construction sites.",
    category: "Trucks",
    tags: ["25 Ton", "6x4", "Tipper"],
    specifications: ["25-ton payload", "Reinforced body", "Air brakes"],
  },
  {
    id: "9",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
    title: "Forklift Truck",
    description:
      "Industrial forklift for warehouse operations and material handling.",
    category: "Forklifts",
    tags: ["3 Ton", "Diesel", "Side Shift"],
    specifications: ["3-ton capacity", "4.5m lift height", "Pneumatic tires"],
  },
];

export const equipmentCategories = [
  "All",
  "Excavators",
  "Loaders",
  "Cranes",
  "Bulldozers",
  "Trucks",
  "Compaction",
  "Forklifts",
];
