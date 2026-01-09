import { Metadata } from "next";
import CarsHero from "@/components/cars/CarsHero";
import CarsGallery from "@/components/cars/CarsGallery";

export const metadata: Metadata = {
  title: "Cars | Rehoboth KFK Motors & Trading",
  description:
    "Explore our premium selection of quality vehicles - SUVs, sedans, pickups, and more from trusted brands.",
};

export default function CarsPage() {
  return (
    <>
      <CarsHero />
      <CarsGallery />
    </>
  );
}
