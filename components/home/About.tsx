"use client";

import { MISSION_VISION, VALUES } from "@/content/site";
import Hero from "../Hero";
import { useLanguage } from "../LanguageProvider";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="sobre">
      <Hero
        as="h2"
        image="/images/cam3.jpg"
        eyebrow={t("Sobre Nós")}
        title={t("Engenharia, tecnologia e inovação num só parceiro.")}
        text={t(
          "A UmZero é uma empresa de engenharia e tecnologia dedicada ao desenvolvimento e implementação de soluções que respondem às necessidades de empresas, instituições e infraestruturas modernas.",
        )}
      />

      <div className="max-w-7xl mx-auto px-5 py-14 grid md:grid-cols-2 gap-6">
        {MISSION_VISION.map((item) => (
          <div
            key={item.title}
            className="bg-card border bd rounded-2xl p-7 card-hover h-full"
          >
            <h3 className="text-xl">{t(item.title)}</h3>
            <p className="mt-3 text-sm t2 leading-relaxed">{t(item.desc)}</p>
          </div>
        ))}
      </div>

      <div className="bg-alt">
        <div className="max-w-7xl mx-auto px-5 py-14">
          <h2 className="text-2xl text-center">{t("Os nossos valores")}</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="bg-card rounded-xl p-5 border bd card-hover h-full"
              >
                <h3 className="text-base">{t(value.title)}</h3>
                <p className="mt-2 text-sm t2">{t(value.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
