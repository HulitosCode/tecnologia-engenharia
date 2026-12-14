"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { Icon } from "./Icons";
import { FOOTER_LINKS, FOOTER_SERVICES } from "@/content/site";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      style={{
        background: "var(--ft)",
        color: "#fff",
        paddingBottom: "env(safe-area-inset-bottom,0px)",
      }}
    >
      <div className="max-w-7xl mx-auto px-5 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="flex items-center gap-2">
            <Icon id="logo" className="w-10 h-10" />
            <span className="font-display font-bold text-2xl">UmZero</span>
          </div>
          <p className="mt-3 text-white/80">
            {t(
              "Soluções integradas de engenharia e tecnologia para um futuro mais conectado.",
            )}
          </p>
        </div>

        <div>
          <h3 className="text-white text-base">{t("Links Rápidos")}</h3>
          <ul className="mt-3 space-y-2 text-white/80">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block transition hover:text-white hover:translate-x-1"
                >
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white text-base">{t("Os Nossos Serviços")}</h3>
          <ul className="mt-3 space-y-2 text-white/80">
            {FOOTER_SERVICES.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="inline-block transition hover:text-white hover:translate-x-1"
                >
                  {t(service.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 text-white/90">
          <p className="flex gap-2">
            <Icon id="i-mail" className="w-5 h-5" />
            info@umzero.co.mz
          </p>
          <p className="flex gap-2">
            <Icon id="i-tel" className="w-5 h-5" />
            +258 84 123 4567
          </p>
          <p className="flex gap-2">
            <Icon id="i-pin" className="w-5 h-5" />
            {t("Maputo, Moçambique")}
          </p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="max-w-7xl mx-auto px-5 py-4 flex flex-wrap justify-between gap-2 text-xs text-white/70">
          <span>{t("© 2026 UmZero. Todos os direitos reservados.")}</span>
          <span>{t("Engenharia · Tecnologia · Inovação")}</span>
        </div>
      </div>
    </footer>
  );
}
