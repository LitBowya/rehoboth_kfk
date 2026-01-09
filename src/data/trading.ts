export interface TradingCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: string[];
  image: string;
}

export const tradingCategories: TradingCategory[] = [
  {
    id: "1",
    title: "Building Materials",
    description:
      "High-quality construction materials including cement, steel, lumber, and finishing supplies for all project needs.",
    icon: "Layers",
    items: [
      "Portland Cement",
      "Reinforcement Steel",
      "Timber & Lumber",
      "Roofing Materials",
      "Tiles & Ceramics",
      "Plumbing Supplies",
    ],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800",
  },
  {
    id: "2",
    title: "Industrial Equipment",
    description:
      "Industrial machinery, tools, and equipment for manufacturing, processing, and production facilities.",
    icon: "Settings",
    items: [
      "Power Tools",
      "Industrial Pumps",
      "Generators",
      "Welding Equipment",
      "Safety Gear",
      "Material Handling",
    ],
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800",
  },
  {
    id: "3",
    title: "Agricultural Products",
    description:
      "Farming equipment, fertilizers, seeds, and agricultural supplies to support the agricultural sector.",
    icon: "Wheat",
    items: [
      "Farm Machinery",
      "Fertilizers",
      "Seeds & Seedlings",
      "Irrigation Systems",
      "Crop Protection",
      "Storage Solutions",
    ],
    image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c8e0a?w=800",
  },
  {
    id: "4",
    title: "Electrical Supplies",
    description:
      "Complete range of electrical components, cables, fixtures, and accessories for residential and commercial use.",
    icon: "Zap",
    items: [
      "Cables & Wiring",
      "Switches & Sockets",
      "Lighting Fixtures",
      "Distribution Boards",
      "Transformers",
      "Control Systems",
    ],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
  },
  {
    id: "5",
    title: "Fuel & Lubricants",
    description:
      "Quality fuel products and lubricants for automotive, industrial, and commercial applications.",
    icon: "Fuel",
    items: [
      "Diesel Fuel",
      "Petrol",
      "Engine Oils",
      "Hydraulic Fluids",
      "Greases",
      "Specialty Lubricants",
    ],
    image: "https://images.unsplash.com/photo-1611270629569-8b357cb88da9?w=800",
  },
  {
    id: "6",
    title: "Consumer Goods",
    description:
      "Wide variety of consumer products and household goods for retail and wholesale distribution.",
    icon: "ShoppingBag",
    items: [
      "Electronics",
      "Home Appliances",
      "Furniture",
      "Office Supplies",
      "Household Items",
      "Personal Care",
    ],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
  },
];

export const tradingCapabilities = [
  {
    title: "Import Services",
    description:
      "Direct import partnerships with manufacturers worldwide, ensuring competitive pricing and quality products.",
    icon: "Ship",
  },
  {
    title: "Export Solutions",
    description:
      "Export facilitation services for Ethiopian products reaching international markets.",
    icon: "Globe",
  },
  {
    title: "Wholesale Distribution",
    description:
      "Large-scale distribution network serving retailers and businesses across the region.",
    icon: "Warehouse",
  },
  {
    title: "Supply Chain Management",
    description:
      "End-to-end supply chain solutions including logistics, warehousing, and delivery.",
    icon: "Truck",
  },
];
