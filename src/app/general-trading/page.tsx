import { Metadata } from "next";
import TradingHero from "@/components/trading/TradingHero";
import TradingCategories from "@/components/trading/TradingCategories";
import TradingCapabilities from "@/components/trading/TradingCapabilities";

export const metadata: Metadata = {
  title: "General Trading | Rehoboth KFK Motors & Trading",
  description:
    "Import, export, and distribution of building materials, industrial equipment, agricultural products, and consumer goods.",
};

export default function GeneralTradingPage() {
  return (
    <>
      <TradingHero />
      <TradingCategories />
      <TradingCapabilities />
    </>
  );
}
