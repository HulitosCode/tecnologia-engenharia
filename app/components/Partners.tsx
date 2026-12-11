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
      <div className="mt-10 max-w-2xl mx-auto">
        <Carousel
          setApi={setApi}
          opts={{ loop: true, align: "start" }}
          className="w-full"
          aria-label={t("Os Nossos Parceiros")}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <CarouselContent>
            {[...PARTNERS, ...PARTNERS].map((partner, i) => (
              <CarouselItem
                key={`${partner.alt}-${i}`}
                className="basis-full sm:basis-1/2"
                aria-hidden={i >= PARTNERS.length || undefined}
              >
                <div className="group bg-card border bd rounded-2xl p-5 card-hover h-full min-h-28 flex items-center justify-center">
                  <Image
                    src={partner.img}
                    alt={partner.alt}
                    width={partner.width}
                    height={partner.height}
                    sizes="(min-width: 640px) 20vw, 60vw"
                    className="zoom-img h-16 w-auto max-w-full mx-auto object-contain"
                    style={{ mixBlendMode: "multiply" }}
                  />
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
              {PARTNERS.map((partner, i) => (
                <button
                  key={partner.alt}
                  type="button"
                  onClick={() => api?.scrollTo(i)}
                  aria-label={String(i + 1)}
                  aria-current={current % PARTNERS.length === i}
                  className={`w-2.5 h-2.5 rounded-full transition ${
                    current % PARTNERS.length === i ? "scale-125" : ""
                  }`}
                  style={{
                    background:
                      current % PARTNERS.length === i ? "#087bcb" : "#dceeff",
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
  );
}
