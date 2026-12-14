"use client";

import Image from "next/image";
import {
  pick,
  type Bilingual,
  type ServiceDetailData,
} from "@/content/serviceDetails";
import { WA, ui } from "@/content/translations";
import CheckList from "../CheckList";
import Hero from "../Hero";
import { Icon } from "../Icons";
import { useLanguage } from "../LanguageProvider";
import ProjectCard from "../ProjectCard";
import SectionHeading from "../SectionHeading";

export default function ServiceDetail({ data }: { data: ServiceDetailData }) {
  const { lang, t } = useLanguage();
  const tx = (value: Bilingual) => pick(value, lang);
  const waHref = `https://wa.me/${WA}?text=${encodeURIComponent(ui[lang].wa)}`;
  const buttonBg = data.accent === "#073B83" ? "#087BCB" : data.accent;

  return (
    <section>
      <Hero
        image={data.heroImage}
        padding="py-16 md:py-24"
        eyebrow={tx(data.eyebrow)}
        title={tx(data.title)}
        text={tx(data.intro)}
      >
        <a
          href={waHref}
          target="_blank"
          rel="noopener"
          className="btn btn-p mt-7"
          style={{ background: buttonBg }}
        >
          {t("Solicitar Orçamento")} <Icon id="i-arr" className="w-4 h-4" />
        </a>
      </Hero>

      <div className="max-w-7xl mx-auto px-5 pt-14">
        <SectionHeading
          center
          variant="caps"
          eyebrow={tx(data.solutions.eyebrow)}
          title={tx(data.solutions.title)}
          text={tx(data.solutions.text)}
        />
        <div
          className={`mt-8 grid sm:grid-cols-2 ${
            data.solutions.cards.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"
          } gap-4`}
        >
          {data.solutions.cards.map((card) => (
            <div
              key={card.title.pt}
              className="bg-alt border bd rounded-xl p-5 text-center card-hover h-full"
            >
              <Icon
                id={`i-${card.icon}`}
                className="w-10 h-10 mx-auto"
                style={{ color: data.accent }}
              />
              <h3 className="mt-3 text-sm">{tx(card.title)}</h3>
              <p className="mt-2 text-xs t2">{tx(card.description)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 py-14 grid md:grid-cols-2 gap-8 items-center">
        <div
          className="group relative h-64 md:h-80 rounded-2xl overflow-hidden"
          aria-hidden="true"
        >
          <Image
            src={data.why.image}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="zoom-img object-cover"
          />
        </div>
        <div>
          <SectionHeading
            variant="caps"
            eyebrow={tx(data.why.eyebrow)}
            title={tx(data.why.title)}
            text={tx(data.why.text)}
          />
          <CheckList
            variant="circle"
            items={data.why.points.map(tx)}
            className="mt-5 space-y-2 text-sm"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 pb-14">
        <SectionHeading
          variant="caps"
          eyebrow={tx(data.projects.eyebrow)}
          title={tx(data.projects.title)}
          text={tx(data.projects.text)}
        />
        <div className="mt-6 grid md:grid-cols-3 gap-5">
          {data.projects.items.map((project) => (
            <ProjectCard
              key={project.title.pt}
              image={project.image}
              imagePosition={project.imagePosition}
              title={tx(project.title)}
              description={tx(project.description)}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 pb-16">
        <div className="relative overflow-hidden rounded-2xl p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="absolute inset-0" aria-hidden="true">
            <Image
              src={data.heroImage}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg,rgba(7,59,131,.86),rgba(8,123,203,.58) 60%,rgba(16,188,235,.28))",
            }}
            aria-hidden="true"
          ></div>
          <div className="relative">
            <h2 className="text-2xl" style={{ color: "#fff" }}>
              {tx(data.cta.title)}
            </h2>
            <p className="mt-1 text-sm" style={{ color: "#e8f4ff" }}>
              {tx(data.cta.text)}
            </p>
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener"
            className="btn bg-white shrink-0 justify-center relative"
            style={{ color: "#073B83" }}
          >
            {t("Solicitar Orçamento")} <Icon id="i-arr" className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
