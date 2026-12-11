import type { Metadata } from "next";
import ServiceDetail from "../../components/ServiceDetail";
import { serviceDetails } from "../../components/serviceDetails";

export const metadata: Metadata = {
  title: "Soluções Digitais | UmZero",
  description: serviceDetails.digital.p.pt,
};

export default function DigitalPage() {
  return (
    <main>
      <ServiceDetail data={serviceDetails.digital} />
    </main>
  );
}
