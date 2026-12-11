import type { Metadata } from "next";
import ServiceDetail from "../../components/ServiceDetail";
import { serviceDetails } from "../../components/serviceDetails";

export const metadata: Metadata = {
  title: "Sistemas de Energia Solar | UmZero",
  description: serviceDetails.solar.p.pt,
};

export default function SolarPage() {
  return (
    <main>
      <ServiceDetail data={serviceDetails.solar} />
    </main>
  );
}
