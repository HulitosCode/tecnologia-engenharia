import type { Metadata } from "next";
import ServiceDetail from "@/components/services/ServiceDetail";
import { serviceDetails } from "@/content/serviceDetails";

export const metadata: Metadata = {
  title: "Soluções Digitais | UmZero",
  description: serviceDetails.digital.intro.pt,
};

export default function DigitalPage() {
  return (
    <main>
      <ServiceDetail data={serviceDetails.digital} />
    </main>
  );
}
