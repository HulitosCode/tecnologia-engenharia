"use client";

import Image from "next/image";
import { useLanguage } from "./LanguageProvider";

const PARTNERS = [
  {
    img: "/images/partner-vektor.jpg",
    width: 620,
    height: 234,
    alt: "Vektor – EPC & Asset Management",
    desc: "Engenharia, aquisição e construção (EPC) e gestão de activos.",
  },
  {
    img: "/images/partner-maputo-tour.jpg",
    width: 420,
    height: 365,
    alt: "Maputo Tour Guides",
    desc: "Visitas guiadas e turismo em Maputo.",
  },
];

export default function Partners() {
  const { t } = useLanguage();

  return (
    <div className="max-w-6xl mx-auto px-5 py-16">
      <div className="text-center">
        <p className="text-sm font-medium text-tech">{t("Parceiros")}</p>
        <h2 className="mt-2 text-2xl md:text-3xl">{t("Os Nossos Parceiros")}</h2>
        <p className="mt-2 text-sm t2">
          {t("Colaboramos com organizações que partilham o nosso compromisso com a qualidade.")}
        </p>
      </div>
      <div className="mt-10 grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {PARTNERS.map((partner) => (
          <div key={partner.alt} className="bg-card border bd rounded-2xl p-6 text-center">
            <Image
              src={partner.img}
              alt={partner.alt}
              width={partner.width}
              height={partner.height}
              sizes="(min-width: 640px) 40vw, 80vw"
              className="h-32 w-auto max-w-full mx-auto object-contain"
              style={{ mixBlendMode: "multiply" }}
            />
            <p className="mt-4 text-sm t2">{t(partner.desc)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
