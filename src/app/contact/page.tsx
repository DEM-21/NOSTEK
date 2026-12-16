import type { Metadata } from "next";
import ContactSection from "@/components/contact/ContactSection";
 
export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez NOSTEK pour discuter de votre projet de site web.",
};
 
export default function ContactPage() {
  return (
    <main>
      <ContactSection />
    </main>
  );
}
 