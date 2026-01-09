import { Metadata } from "next";
import ConstructionHero from "@/components/construction/ConstructionHero";
import ConstructionServices from "@/components/construction/ConstructionServices";
import ProjectGallery from "@/components/construction/ProjectGallery";

export const metadata: Metadata = {
  title: "Building & Construction | Rehoboth KFK Motors & Trading",
  description:
    "Professional construction services including commercial buildings, residential projects, infrastructure development, and more.",
};

export default function BuildingConstructionPage() {
  return (
    <>
      <ConstructionHero />
      <ConstructionServices />
      <ProjectGallery />
    </>
  );
}
