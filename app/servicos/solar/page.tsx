import type { Metadata } from "next";
import ServiceDetail from "@/components/services/ServiceDetail";
import { serviceDetails } from "@/content/serviceDetails";

export const metadata: Metadata = {
  title: "Sistemas de Energia Solar | UmZero",
  description: serviceDetails.solar.intro.pt,
};

export default function SolarPage() {
  return (
    <main>
      <ServiceDetail data={serviceDetails.solar} />
    </main>
  );
}
