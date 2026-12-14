"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import Reveal from "./Reveal";
import { useLanguage } from "./LanguageProvider";

const PARTNERS = [
  {
    img: "/images/partner-vektor.jpg",
    width: 620,
    height: 234,
    alt: "Vektor – EPC & Asset Management",
  },
  {
    img: "/images/partner-maputo-tour.jpg",
    width: 420,
    height: 365,
    alt: "Maputo Tour Guides",
  },
];

export default function Partners() {
  const { t } = useLanguage();
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const partnerCard = (
    partner: (typeof PARTNERS)[number],
    imgClassName: string,
  ) => (
    <div className="group bg-card border bd rounded-2xl p-5 card-hover h-full min-h-28 flex items-center justify-center">
      <Image
        src={partner.img}
        alt={partner.alt}
        width={partner.width}
        height={partner.height}
        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 35vw, 60vw"
        className={imgClassName}
        style={{ mixBlendMode: "multiply" }}
      />
    </div>
  );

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
    <div className="max-w-7xl mx-auto px-5 py-12">
      <Reveal className="text-center">
        <p className="text-sm font-medium text-tech">{t("Parceiros")}</p>
        <h2 className="mt-2 text-2xl md:text-3xl">{t("Os Nossos Parceiros")}</h2>
        <p className="mt-2 text-sm t2">
          {t("Colaboramos com organizações que partilham o nosso compromisso com a qualidade.")}
        </p>
      </Reveal>
      {/* Mobile: carrossel, 1 parceiro por ecrã */}
      <div className="mt-10 max-w-2xl mx-auto sm:hidden">
        <Carousel
          setApi={setApi}
          opts={{ loop: true, align: "start" }}
          className="w-full"
          aria-label={t("Os Nossos Parceiros")}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onPointerDown={() => setPaused(true)}
          onPointerUp={() => setPaused(false)}
          onPointerCancel={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <CarouselContent>
            {PARTNERS.map((partner) => (
              <CarouselItem key={partner.alt} className="basis-full">
                {partnerCard(
                  partner,
                  "zoom-img h-16 w-auto max-w-full mx-auto object-contain",
                )}
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-6 flex items-center justify-center gap-4">
            <CarouselPrevious
              aria-label={t("Anterior")}
              className="static translate-y-0 -translate-x-0"
            />
            <div className="flex items-center gap-2">
              {PARTNERS.map((partner, i) => (
                <button
                  key={partner.alt}
                  type="button"
                  onClick={() => api?.scrollTo(i)}
                  aria-label={String(i + 1)}
                  aria-current={current === i}
                  className={`w-2.5 h-2.5 rounded-full transition ${
                    current === i ? "scale-125" : ""
                  }`}
                  style={{
                    background: current === i ? "#087bcb" : "#dceeff",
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

      {/* Tablet/desktop: grelha estática, os dois parceiros visíveis */}
      <div className="mt-10 hidden sm:grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {PARTNERS.map((partner) => (
          <div key={partner.alt}>
            {partnerCard(
              partner,
              "zoom-img h-16 md:h-20 w-auto max-w-full mx-auto object-contain",
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
