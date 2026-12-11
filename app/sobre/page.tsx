import type { Metadata } from "next";
import AboutUs from "../components/AboutUs";

export const metadata: Metadata = {
  title: "Sobre Nós | UmZero",
  description:
    "A UmZero é uma empresa de engenharia e tecnologia dedicada ao desenvolvimento e implementação de soluções que respondem às necessidades de empresas, instituições e infraestruturas modernas.",
};

export default function SobrePage() {
  return (
    <main>
      <AboutUs />
    </main>
  );
}
