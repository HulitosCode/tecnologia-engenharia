"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import Partners from "./Partners";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import Reveal from "./Reveal";
import SobrePage from "./SobrePage";
import Projects from "./Projects";

const AREAS = [
  {
    img: "/images/web.jpg",
    href: "/servicos/digital",
    title: "Soluções Digitais",
    desc: "Websites, identidade visual e marketing digital.",
  },
  {
    img: "/images/security.jpg",
    href: "/servicos/seguranca",
    title: "Sistemas de Segurança Electrónica",
    desc: "CCTV, controlo de acesso, portões automáticos e mais.",
  },
  {
    img: "/images/solar.jpg",
    href: "/servicos/solar",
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

export default function Home() {
  const { t } = useLanguage();
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    if (
      paused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return () => {
        api.off("select", onSelect);
      };
    }
    const id = setInterval(() => {
      api.scrollNext();
    }, 4000);
    return () => {
      clearInterval(id);
      api.off("select", onSelect);
    };
  }, [api, paused]);

  return (
    <section id="home">
      <div className="heroBg relative overflow-hidden">
        <div className="hero-img" aria-hidden="true">
          <Image
            src="/images/home.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 py-20 md:py-30 grid md:grid-cols-2 gap-10 items-center">
          <Reveal>
            <p className="text-sm font-medium text-tech flex items-center gap-3">
              <span className="w-10 h-px bg-tech"></span>
              {t("Soluções de Engenharia e Tecnologia")}
            </p>
            <h1 className="mt-5 text-3xl md:text-4xl leading-tight">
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
              <Link href="/servicos" className="btn btn-p">
                {t("Conheça os Serviços")}{" "}
                <svg className="w-4 h-4">
                  <use href="#i-arr" />
                </svg>
              </Link>
              <Link href="/contactos" className="btn btn-o">
                {t("Contacte-nos")}
              </Link>
            </div>
          </Reveal>
          <div></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 py-16">
        <Reveal className="text-center">
          <p className="text-sm font-medium text-tech">{t("As Nossas Áreas de Actuação")}</p>
          <h2 className="mt-2 text-2xl md:text-3xl">{t("Soluções completas. Um só parceiro.")}</h2>
        </Reveal>
        <div className="mt-10 grid lg:grid-cols-3 gap-6">
          {AREAS.map((area, i) => (
            <Reveal key={area.title} className="h-full" delay={i * 80}>
            <article className="group bg-card border bd rounded-2xl overflow-hidden flex card-hover h-full">
              <div className="relative w-2/5 shrink-0 min-h-[11rem]" aria-hidden="true">
                <Image
                  src={area.img}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 19vw, 40vw"
                  className="zoom-img object-cover"
                  style={
                    area.img === "/images/security.jpg"
                      ? { objectPosition: "22% 40%" }
                      : undefined
                  }
                />
              </div>
              <div className="p-5 flex flex-col justify-center">
                <h3 className="text-lg">{t(area.title)}</h3>
                <p className="mt-2 text-sm t2">{t(area.desc)}</p>
                <a
                  href={area.href}
                  className="mt-4 inline-flex gap-1 items-center text-sm font-medium text-tech [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-1"
                >
                  {t("Saber Mais")}{" "}
                  <svg className="w-4 h-4">
                    <use href="#i-arr" />
                  </svg>
                </a>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="bg-alt">
        <div className="max-w-7xl mx-auto px-5 py-14 grid lg:grid-cols-5 gap-8 items-center">
          <Reveal className="lg:col-span-2">
            <p className="text-sm font-medium text-tech">{t("Porquê a UmZero?")}</p>
            <h2 className="mt-2 text-2xl md:text-3xl">{t("Inovação. Fiabilidade. Resultados.")}</h2>
            <p className="mt-3 t2 text-sm">
              {t("Compromisso com a qualidade e a excelência em cada projecto.")}
            </p>
          </Reveal>
          <div className="lg:col-span-3 min-w-0">
            <Carousel
              setApi={setApi}
              opts={{ loop: true, align: "start" }}
              className="w-full"
              aria-label={t("Porquê a UmZero?")}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onPointerDown={() => setPaused(true)}
              onPointerUp={() => setPaused(false)}
              onPointerCancel={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
            >
              <CarouselContent>
                {WHY.map((item) => (
                  <CarouselItem
                    key={item.title}
                    className="basis-full sm:basis-1/2 lg:basis-1/4"
                  >
                    <div className="text-center h-full flex flex-col justify-center px-4 py-2 sm:min-h-[8.5rem]">
                      <svg className="w-9 h-9 mx-auto text-tech">
                        <use href={item.icon} />
                      </svg>
                      <h3 className="mt-2 text-sm">{t(item.title)}</h3>
                      <p className="text-xs t2 mt-1">{t(item.desc)}</p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="mt-6 flex items-center justify-center gap-4">
                <CarouselPrevious
                  aria-label={t("Anterior")}
                  className="static translate-y-0 -translate-x-0"
                />
                <div className="flex items-center gap-2">
                  {WHY.map((item, i) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => api?.scrollTo(i)}
                      aria-label={String(i + 1)}
                      aria-current={current === i}
                      className={`w-2.5 h-2.5 rounded-full transition ${
                        current === i ? "scale-125" : ""
                      }`}
                      style={{
                        background:
                          current === i ? "#087bcb" : "#dceeff",
                      }}
                    />
                  ))}
                </div>
                <CarouselNext
                  aria-label={t("Seguinte")}
                  className="static translate-y-0 translate-x-0"
                />
              </div>
            </Carousel>
          </div>
        </div>
      </div>

      <Partners />

      <Projects />

      <SobrePage />
    </section>
  );
}
