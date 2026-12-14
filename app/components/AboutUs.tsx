"use client";

import Image from "next/image";
import Reveal from "./Reveal";
import Projects from "./Projects";
import { useLanguage } from "./LanguageProvider";

export const MISSION_VISION = [
  {
    title: "Missão",
    desc: "Desenvolver e fornecer soluções integradas de engenharia e tecnologia que contribuam para a eficiência, segurança e transformação digital de empresas, instituições e infraestruturas.",
  },
  {
    title: "Visão",
    desc: "Ser uma empresa de referência em engenharia e tecnologia, reconhecida pela qualidade das suas soluções, capacidade de inovação e contribuição para o desenvolvimento tecnológico e sustentável.",
  },
];

export const VALUES = [
  {
    title: "Excelência",
    desc: "Compromisso com a qualidade, precisão e melhoria contínua em tudo o que fazemos.",
  },
  {
    title: "Inovação",
    desc: "Procuramos novas tecnologias e abordagens para desenvolver soluções eficientes e relevantes.",
  },
  {
    title: "Integridade",
    desc: "Actuamos com transparência, responsabilidade e ética nas relações com clientes e parceiros.",
  },
  {
    title: "Compromisso com o Cliente",
    desc: "Procuramos compreender as necessidades de cada cliente e desenvolver soluções adequadas às suas expectativas.",
  },
  {
    title: "Colaboração",
    desc: "Valorizamos o trabalho em equipa e a construção de relações profissionais duradouras.",
  },
  {
    title: "Sustentabilidade",
    desc: "Promovemos soluções e práticas que contribuam para uma utilização mais eficiente e responsável dos recursos.",
  },
];

export default function AboutUs() {
  const { t } = useLanguage();

  return (
    <section id="sobre">
      <div className="heroBg relative overflow-hidden">
        <div className="hero-img" aria-hidden="true">
          <Image
            src="/images/cam3.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 py-14 md:py-20">
          <Reveal>
          <p className="text-sm font-medium text-tech flex items-center gap-3">
            <span className="w-10 h-px bg-tech"></span>
            {t("Sobre Nós")}
          </p>
          <h2 className="mt-4 text-3xl md:text-5xl leading-tight max-w-2xl">
            {t("Engenharia, tecnologia e inovação num só parceiro.")}
          </h2>
          <p className="mt-4 t2 max-w-xl leading-relaxed">
            {t(
              "A UmZero é uma empresa de engenharia e tecnologia dedicada ao desenvolvimento e implementação de soluções que respondem às necessidades de empresas, instituições e infraestruturas modernas.",
            )}
          </p>
          </Reveal>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-5 py-14 grid md:grid-cols-2 gap-6">
        {MISSION_VISION.map((item, i) => (
          <Reveal key={item.title} className="h-full" delay={i * 80}>
            <div className="bg-card border bd rounded-2xl p-7 card-hover h-full">
              <h3 className="text-xl">{t(item.title)}</h3>
              <p className="mt-3 text-sm t2 leading-relaxed">{t(item.desc)}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="bg-alt">
        <div className="max-w-7xl mx-auto px-5 py-14">
          <Reveal>
            <h2 className="text-2xl text-center">{t("Os nossos valores")}</h2>
          </Reveal>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} className="h-full" delay={(i % 3) * 80}>
                <div className="bg-card rounded-xl p-5 border bd card-hover h-full">
                  <h3 className="text-base">{t(value.title)}</h3>
                  <p className="mt-2 text-sm t2">{t(value.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      <Projects />
    </section>
  );
}
