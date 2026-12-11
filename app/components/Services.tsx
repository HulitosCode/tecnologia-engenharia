"use client";

import Image from "next/image";
import { useLanguage } from "./LanguageProvider";

const SERVICES = [
  {
    img: "/images/web.jpg",
    href: "/servicos/digital",
    icon: "#i-web",
    iconClass: "w-8 h-8 text-tech",
    title: "Soluções Digitais",
    desc: "Ajudamos empresas a estabelecer e fortalecer a sua presença digital através de soluções modernas e personalizadas.",
    items: [
      "Desenvolvimento de Websites",
      "Design Gráfico",
      "Identidade Visual",
      "Marketing Digital e Redes Sociais",
    ],
    quote: "Transforme a sua presença digital com a UmZero.",
    quoteClass: "italic text-tech",
    quoteStyle: undefined as React.CSSProperties | undefined,
    cardClass: "bg-card",
    checkClass: "w-4 h-4 mt-0.5 text-tech shrink-0",
    btnStyle: undefined as React.CSSProperties | undefined,
  },
  {
    img: "/images/security.jpg",
    href: "/servicos/seguranca",
    icon: "#i-shield",
    iconClass: "w-8 h-8 text-deep",
    title: "Sistemas de Segurança Electrónica",
    desc: "Soluções integradas para proteger pessoas, bens e infraestruturas, com tecnologia de ponta.",
    items: [
      "CCTV e Videovigilância",
      "Portões Automáticos",
      "Controlo de Acesso",
      "Cercas Eléctricas",
    ],
    quote: "Mais segurança, maior tranquilidade.",
    quoteClass: "italic",
    quoteStyle: { color: "var(--title)" } as React.CSSProperties,
    cardClass: "bg-alt",
    checkClass: "w-4 h-4 mt-0.5 text-tech shrink-0",
    btnStyle: { background: "#073B83" } as React.CSSProperties,
  },
  {
    img: "/images/solar.jpg",
    href: "/servicos/solar",
    icon: "#i-sun",
    iconClass: "w-8 h-8 text-tech",
    title: "Sistemas de Energia Solar",
    desc: "Soluções de energia solar para maior eficiência, redução de custos e um futuro sustentável.",
    items: [
      "Instalação de Painéis Solares",
      "Manutenção e Assistência",
      "Comissionamento",
      "Avaliação e Suporte Técnico",
    ],
    quote: "Energia limpa para um futuro sustentável.",
    quoteClass: "italic text-tech",
    quoteStyle: undefined as React.CSSProperties | undefined,
    cardClass: "bg-card",
    checkClass: "w-4 h-4 mt-0.5 text-leaf shrink-0",
    btnStyle: undefined as React.CSSProperties | undefined,
  },
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="servicos">
      <div className="heroBg relative overflow-hidden">
        <div className="hero-img grid grid-cols-3 gap-1" aria-hidden="true">
          {SERVICES.map((service) => (
            <div key={service.title} className="relative h-full">
              <Image
                src={service.img}
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 768px) 33vw, 33vw"
                className="object-cover"
                style={
                  service.img === "/images/security.jpg"
                    ? { objectPosition: "22% 40%" }
                    : undefined
                }
              />
            </div>
          ))}
        </div>
        <div className="relative max-w-6xl mx-auto px-5 py-14 md:py-20">
          <p className="text-sm font-medium text-tech flex items-center gap-3">
            <span className="w-10 h-px bg-tech"></span>
            {t("Os Nossos Serviços")}
          </p>
          <h1 className="mt-4 text-3xl md:text-5xl leading-tight max-w-2xl">
            {t("Soluções completas para um mundo mais")}{" "}
            <span className="text-tech">{t("seguro e conectado.")}</span>
          </h1>
          <p className="mt-4 t2 max-w-lg">
            {t(
              "Combinamos engenharia e tecnologia para oferecer soluções eficientes, seguras e sustentáveis.",
            )}
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-5 py-14 space-y-8">
        {SERVICES.map((service) => (
          <article
            key={service.title}
            className={`grid md:grid-cols-12 gap-6 ${service.cardClass} border bd rounded-2xl p-5 items-center`}
          >
            <div className="relative h-44 md:col-span-3 rounded-xl overflow-hidden" aria-hidden="true">
              <Image
                src={service.img}
                alt=""
                fill
                sizes="(min-width: 768px) 25vw, 100vw"
                className="object-cover"
                style={
                  service.img === "/images/security.jpg"
                    ? { objectPosition: "22% 40%" }
                    : undefined
                }
              />
            </div>
            <div className="md:col-span-6">
              <svg className={service.iconClass}>
                <use href={service.icon} />
              </svg>
              <h2 className="mt-2 text-xl">{t(service.title)}</h2>
              <p className="mt-2 text-sm t2">{t(service.desc)}</p>
              <ul className="mt-3 grid sm:grid-cols-2 gap-y-1 text-sm">
                {service.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <svg className={service.checkClass}>
                      <use href="#i-chk" />
                    </svg>
                    {t(item)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-3 md:border-l bd md:pl-6">
              <p className={service.quoteClass} style={service.quoteStyle}>
                {t(service.quote)}
              </p>
              <a href={service.href} className="btn btn-p mt-4" style={service.btnStyle}>
                {t("Saber Mais")}{" "}
                <svg className="w-4 h-4">
                  <use href="#i-arr" />
                </svg>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
