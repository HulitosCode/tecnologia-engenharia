"use client";

import Image from "next/image";
import { PARTNERS } from "@/content/site";
import { useLanguage } from "../LanguageProvider";
import SectionHeading from "../SectionHeading";

export default function Partners() {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-5 py-12">
      <SectionHeading
        center
        eyebrow={t("Parceiros")}
        title={t("Os Nossos Parceiros")}
        text={t(
          "Colaboramos com organizações que partilham o nosso compromisso com a qualidade.",
        )}
      />
      <div className="mt-10 grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {PARTNERS.map((partner) => (
          <div
            key={partner.alt}
            className="group bg-card border bd rounded-2xl p-5 card-hover h-full min-h-28 flex items-center justify-center"
          >
            <Image
              src={partner.img}
              alt={partner.alt}
              width={partner.width}
              height={partner.height}
              sizes="(min-width: 640px) 35vw, 60vw"
              className="zoom-img h-16 md:h-20 w-auto max-w-full object-contain"
              style={{ mixBlendMode: "multiply" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
