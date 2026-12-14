import type { Metadata } from "next";
import ServiceDetail from "@/components/services/ServiceDetail";
import { serviceDetails } from "@/content/serviceDetails";

export const metadata: Metadata = {
  title: "Sistemas de Segurança Electrónica | UmZero",
  description: serviceDetails.seguranca.intro.pt,
};

export default function SegurancaPage() {
  return (
    <main>
      <ServiceDetail data={serviceDetails.seguranca} />
    </main>
  );
}
