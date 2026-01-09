import { Metadata } from "next";
import EquipmentHero from "@/components/equipment/EquipmentHero";
import EquipmentGallery from "@/components/equipment/EquipmentGallery";
import RentalInfo from "@/components/equipment/RentalInfo";

export const metadata: Metadata = {
  title: "Equipment Rentals | Rehoboth KFK Motors & Trading",
  description:
    "Rent heavy machinery and construction equipment - excavators, loaders, cranes, bulldozers, and more. Flexible rental terms available.",
};

export default function EquipmentRentalsPage() {
  return (
    <>
      <EquipmentHero />
      <EquipmentGallery />
      <RentalInfo />
    </>
  );
}
