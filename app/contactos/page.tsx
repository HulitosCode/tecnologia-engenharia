import type { Metadata } from "next";
import Contact from "../components/Contact";

export const metadata: Metadata = {
  title: "Contactos | UmZero",
  description:
    "Fale connosco. Estamos prontos para ajudar a transformar as suas ideias em soluções.",
};

export default function ContactosPage() {
  return (
    <main>
      <Contact />
    </main>
  );
}
