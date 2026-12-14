import type { Metadata } from "next";
import Services from "@/components/services/Services";

export const metadata: Metadata = {
  title: "Os Nossos Serviços | UmZero",
  description:
    "Soluções completas para um mundo mais seguro e conectado. Combinamos engenharia e tecnologia para oferecer soluções eficientes, seguras e sustentáveis.",
};

export default function ServicosPage() {
  return (
    <main>
      <Services />
    </main>
  );
}
