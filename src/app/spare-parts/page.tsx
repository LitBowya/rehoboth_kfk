import { Metadata } from "next";
import SparePartsHero from "@/components/spare-parts/SparePartsHero";
import SparePartsGallery from "@/components/spare-parts/SparePartsGallery";

export const metadata: Metadata = {
  title: "Spare Parts | Rehoboth KFK Motors & Trading",
  description:
    "Quality spare parts for all major vehicle brands. Genuine and aftermarket components for engine, brakes, suspension, and more.",
};

export default function SparePartsPage() {
  return (
    <>
      <SparePartsHero />
      <SparePartsGallery />
    </>
  );
}
