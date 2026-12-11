import type { Metadata } from "next";
import ServiceDetail from "../../components/ServiceDetail";
import { serviceDetails } from "../../components/serviceDetails";

export const metadata: Metadata = {
  title: "Sistemas de Segurança Electrónica | UmZero",
  description: serviceDetails.seguranca.p.pt,
};

export default function SegurancaPage() {
  return (
    <main>
      <ServiceDetail data={serviceDetails.seguranca} />
    </main>
  );
}
