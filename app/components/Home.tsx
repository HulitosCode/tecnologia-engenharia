"use client";

import Image from "next/image";
import { useLanguage } from "./LanguageProvider";

const AREAS = [
  {
    img: "/images/web.jpg",
    title: "Soluções Digitais",
    desc: "Websites, identidade visual e marketing digital.",
  },
  {
    img: "/images/security.jpg",
    title: "Sistemas de Segurança Electrónica",
    desc: "CCTV, controlo de acesso, portões automáticos e mais.",
  },
  {
    img: "/images/solar.jpg",
    title: "Sistemas de Energia Solar",
    desc: "Instalação, manutenção e suporte técnico.",
  },
];

const WHY = [
  { icon: "#i-gear", title: "Qualidade Técnica", desc: "Soluções construídas com experiência." },
  { icon: "#i-bulb", title: "Inovação", desc: "Tecnologia de ponta." },
  { icon: "#i-hand", title: "Compromisso", desc: "Parceria de longo prazo." },
  { icon: "#i-shield", title: "Suporte Dedicado", desc: "Assistência sempre que precisar." },
];

const PROJECTS = [
  { img: "/images/web.jpg", label: "Projecto Web" },
  { img: "/images/web.jpg", label: "Identidade Visual" },
  { img: "/images/security.jpg", label: "Soluções de Segurança" },
  { img: "/images/solar.jpg", label: "Energia Solar" },
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <section id="home">
      <div className="heroBg relative overflow-hidden">
        <div className="hero-img" aria-hidden="true">
          <Image
            src="/images/building.jpg"
            alt=""
            fill
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-5 py-20 md:py-32 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm font-medium text-tech flex items-center gap-3">
              <span className="w-10 h-px bg-tech"></span>
              {t("Soluções de Engenharia e Tecnologia")}
            </p>
            <h1 className="mt-5 text-4xl md:text-5xl leading-tight">
              {t("Engenharia que transforma.")}
              <br />
              <span className="text-tech">{t("Tecnologia que conecta.")}</span>
            </h1>
            <p className="mt-5 t2 max-w-md leading-relaxed">
              {t(
                "Desenvolvemos soluções integradas de tecnologia e engenharia para um mundo mais seguro, eficiente e conectado.",
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#servicos" className="btn btn-p">
                {t("Conheça os Serviços")}{" "}
                <svg className="w-4 h-4">
                  <use href="#i-arr" />
                </svg>
              </a>
              <a href="#contactos" className="btn btn-o">
                {t("Contacte-nos")}
              </a>
            </div>
          </div>
          <div></div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 py-16">
        <div className="text-center">
          <p className="text-sm font-medium text-tech">{t("As Nossas Áreas de Actuação")}</p>
          <h2 className="mt-2 text-2xl md:text-3xl">{t("Soluções completas. Um só parceiro.")}</h2>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {AREAS.map((area) => (
            <article key={area.title} className="bg-card border bd rounded-2xl overflow-hidden">
              <div className="relative h-36" aria-hidden="true">
                <Image
                  src={area.img}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                  style={
                    area.img === "/images/security.jpg"
                      ? { objectPosition: "22% 40%" }
                      : undefined
                  }
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg">{t(area.title)}</h3>
                <p className="mt-2 text-sm t2">{t(area.desc)}</p>
                <a
                  href="#servicos"
                  className="mt-4 inline-flex gap-1 items-center text-sm font-medium text-tech"
                >
                  {t("Saber Mais")}{" "}
                  <svg className="w-4 h-4">
                    <use href="#i-arr" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="bg-alt">
        <div className="max-w-6xl mx-auto px-5 py-14 grid lg:grid-cols-5 gap-8 items-center">
          <div className="lg:col-span-2">
            <p className="text-sm font-medium text-tech">{t("Porquê a UmZero?")}</p>
            <h2 className="mt-2 text-2xl md:text-3xl">{t("Inovação. Fiabilidade. Resultados.")}</h2>
            <p className="mt-3 t2 text-sm">
              {t("Compromisso com a qualidade e a excelência em cada projecto.")}
            </p>
          </div>
          <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-5 text-center">
            {WHY.map((item) => (
              <div key={item.title}>
                <svg className="w-9 h-9 mx-auto text-tech">
                  <use href={item.icon} />
                </svg>
                <h3 className="mt-2 text-sm">{t(item.title)}</h3>
                <p className="text-xs t2 mt-1">{t(item.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 py-16">
        <div className="text-center">
          <p className="text-sm font-medium text-tech">{t("Os Nossos Projectos")}</p>
          <h2 className="mt-2 text-2xl md:text-3xl">{t("Conheça as nossas capacidades")}</h2>
        </div>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {PROJECTS.map((project) => (
            <a
              key={project.label}
              href="#servicos"
              className="rounded-xl overflow-hidden border bd block"
            >
              <div className="relative h-32" aria-hidden="true">
                <Image
                  src={project.img}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover"
                  style={
                    project.img === "/images/security.jpg"
                      ? { objectPosition: "22% 40%" }
                      : undefined
                  }
                />
              </div>
              <p className="bg-deep text-white text-sm px-3 py-2">{t(project.label)}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
