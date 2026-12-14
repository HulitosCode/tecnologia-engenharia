"use client";

import Link from "next/link";
import Hero from "../Hero";
import { Icon } from "../Icons";
import { useLanguage } from "../LanguageProvider";

export default function HomeHero() {
  const { t } = useLanguage();

  return (
    <Hero
      image="/images/home.png"
      padding="py-20 md:py-30"
      eyebrow={t("Soluções de Engenharia e Tecnologia")}
      title={
        <>
          {t("Engenharia que transforma.")}
          <br />
          <span className="text-tech">{t("Tecnologia que conecta.")}</span>
        </>
      }
      text={t(
        "Desenvolvemos soluções integradas de tecnologia e engenharia para um mundo mais seguro, eficiente e conectado.",
      )}
    >
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/servicos" className="btn btn-p">
          {t("Conheça os Serviços")} <Icon id="i-arr" className="w-4 h-4" />
        </Link>
        <Link href="/contactos" className="btn btn-o">
          {t("Contacte-nos")}
        </Link>
      </div>
    </Hero>
  );
}
