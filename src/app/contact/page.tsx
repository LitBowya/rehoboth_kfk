import { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import LocationMap from "@/components/contact/LocationMap";

export const metadata: Metadata = {
  title: "Contact Us | Rehoboth KFK Motors & Trading",
  description:
    "Get in touch with Rehoboth KFK Motors and Trading Enterprise. Contact us for inquiries about vehicles, spare parts, equipment rentals, and more.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactForm />
      <LocationMap />
    </>
  );
}
