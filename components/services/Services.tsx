"use client";

import Image from "next/image";
import Link from "next/link";
import { SERVICE_OVERVIEW } from "@/content/site";
import CheckList from "../CheckList";
import Hero from "../Hero";
import { Icon } from "../Icons";
import { useLanguage } from "../LanguageProvider";

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="servicos">
      <Hero
        image="/images/camara1.jpg"
        eyebrow={t("Os Nossos Serviços")}
        title={
          <>
            {t("Soluções completas para um mundo mais")}{" "}
            <span className="text-tech">{t("seguro e conectado.")}</span>
          </>
        }
        text={t(
          "Combinamos engenharia e tecnologia para oferecer soluções eficientes, seguras e sustentáveis.",
        )}
      />

      <div className="max-w-7xl mx-auto px-5 py-14 space-y-8">
        {SERVICE_OVERVIEW.map((service) => (
          <article
            key={service.slug}
            className={`group grid md:grid-cols-12 gap-6 ${
              service.tone === "alt" ? "bg-alt" : "bg-card"
            } border bd rounded-2xl p-5 items-center card-hover`}
          >
            <div
              className="relative h-44 md:col-span-3 rounded-xl overflow-hidden"
              aria-hidden="true"
            >
              <Image
                src={service.img}
                alt=""
                fill
                sizes="(min-width: 768px) 25vw, 100vw"
                className="zoom-img object-cover"
              />
            </div>

            <div className="md:col-span-6">
              <Icon
                id={service.icon}
                className={`w-8 h-8 ${
                  service.tone === "alt" ? "text-deep" : "text-tech"
                }`}
              />
              <h2 className="mt-2 text-xl">{t(service.title)}</h2>
              <p className="mt-2 text-sm t2">{t(service.desc)}</p>
              <CheckList
                items={service.items.map((item) => t(item))}
                iconClassName={
                  service.slug === "solar"
                    ? "w-4 h-4 mt-0.5 text-leaf shrink-0"
                    : undefined
                }
              />
            </div>

            <div className="md:col-span-3 md:border-l bd md:pl-6">
              <p
                className={service.tone === "alt" ? "italic" : "italic text-tech"}
                style={
                  service.tone === "alt" ? { color: "var(--title)" } : undefined
                }
              >
                {t(service.quote)}
              </p>
              <Link
                href={service.href}
                className="btn btn-p mt-4"
                style={{ background: service.accent }}
              >
                {t("Saber Mais")} <Icon id="i-arr" className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
