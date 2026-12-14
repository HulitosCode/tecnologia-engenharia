"use client";

import Image from "next/image";
import Link from "next/link";
import { HOME_AREAS } from "@/content/site";
import { Icon } from "../Icons";
import { useLanguage } from "../LanguageProvider";
import SectionHeading from "../SectionHeading";

export default function Areas() {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-5 py-16">
      <SectionHeading
        center
        eyebrow={t("As Nossas Áreas de Actuação")}
        title={t("Soluções completas. Um só parceiro.")}
      />
      <div className="mt-10 grid lg:grid-cols-3 gap-6">
        {HOME_AREAS.map((area) => (
          <article
            key={area.title}
            className="group bg-card border bd rounded-2xl overflow-hidden flex card-hover"
          >
            <div
              className="relative w-2/5 shrink-0 min-h-[11rem]"
              aria-hidden="true"
            >
              <Image
                src={area.img}
                alt=""
                fill
                sizes="(min-width: 1024px) 19vw, 40vw"
                className="zoom-img object-cover"
                style={
                  area.imagePosition
                    ? { objectPosition: area.imagePosition }
                    : undefined
                }
              />
            </div>
            <div className="p-5 flex flex-col justify-center">
              <h3 className="text-lg">{t(area.title)}</h3>
              <p className="mt-2 text-sm t2">{t(area.desc)}</p>
              <Link
                href={area.href}
                className="mt-4 inline-flex gap-1 items-center text-sm font-medium text-tech [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-1"
              >
                {t("Saber Mais")} <Icon id="i-arr" className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
