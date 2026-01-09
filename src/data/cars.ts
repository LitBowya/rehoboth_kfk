export interface Car {
  id: string;
  image: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  year?: string;
  mileage?: string;
  fuelType?: string;
}

export const cars: Car[] = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
    title: "Toyota Land Cruiser V8",
    description:
      "Premium SUV with exceptional off-road capabilities and luxurious interior. Perfect for both city driving and adventure.",
    category: "SUV",
    tags: ["4WD", "Diesel", "Automatic"],
    year: "2023",
    mileage: "0 km",
    fuelType: "Diesel",
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=800",
    title: "Mercedes-Benz E-Class",
    description:
      "Elegant sedan combining performance, comfort, and cutting-edge technology for the discerning driver.",
    category: "Sedan",
    tags: ["Luxury", "Petrol", "Automatic"],
    year: "2023",
    mileage: "15,000 km",
    fuelType: "Petrol",
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800",
    title: "Toyota Hilux Double Cab",
    description:
      "Rugged and reliable pickup truck ideal for construction sites, farms, and heavy-duty transportation needs.",
    category: "Pickup",
    tags: ["4WD", "Diesel", "Manual"],
    year: "2022",
    mileage: "25,000 km",
    fuelType: "Diesel",
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
    title: "BMW 5 Series",
    description:
      "Executive sedan offering dynamic performance, advanced technology, and refined luxury.",
    category: "Sedan",
    tags: ["Luxury", "Petrol", "Automatic"],
    year: "2023",
    mileage: "8,000 km",
    fuelType: "Petrol",
  },
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800",
    title: "Nissan Patrol",
    description:
      "Legendary off-road vehicle with powerful V8 engine and advanced terrain management systems.",
    category: "SUV",
    tags: ["4WD", "Petrol", "Automatic"],
    year: "2022",
    mileage: "18,000 km",
    fuelType: "Petrol",
  },
  {
    id: "6",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
    title: "Toyota Prado TXL",
    description:
      "Versatile mid-size SUV perfect for family adventures and daily commuting with premium features.",
    category: "SUV",
    tags: ["4WD", "Diesel", "Automatic"],
    year: "2023",
    mileage: "5,000 km",
    fuelType: "Diesel",
  },
  {
    id: "7",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800",
    title: "Ford Ranger Raptor",
    description:
      "High-performance pickup designed for extreme off-road adventures with race-bred suspension.",
    category: "Pickup",
    tags: ["4WD", "Diesel", "Automatic"],
    year: "2023",
    mileage: "0 km",
    fuelType: "Diesel",
  },
  {
    id: "8",
    image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800",
    title: "Lexus LX 600",
    description:
      "Ultimate luxury SUV with twin-turbocharged engine and world-class craftsmanship.",
    category: "SUV",
    tags: ["4WD", "Petrol", "Automatic"],
    year: "2023",
    mileage: "0 km",
    fuelType: "Petrol",
  },
  {
    id: "9",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800",
    title: "Isuzu D-Max",
    description:
      "Reliable workhorse truck with excellent fuel efficiency and impressive towing capacity.",
    category: "Pickup",
    tags: ["4WD", "Diesel", "Manual"],
    year: "2022",
    mileage: "30,000 km",
    fuelType: "Diesel",
  },
];

export const carCategories = ["All", "SUV", "Sedan", "Pickup"];
