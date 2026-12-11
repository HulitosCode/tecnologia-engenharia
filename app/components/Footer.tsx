"use client";

import Reveal from "./Reveal";
import { useLanguage } from "./LanguageProvider";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/servicos", label: "Serviços" },
  { href: "/#sobre", label: "Sobre Nós" },
  { href: "/contactos", label: "Contactos" },
];

const SERVICES = [
  { href: "/servicos/digital", label: "Soluções Digitais" },
  { href: "/servicos/seguranca", label: "Sistemas de Segurança Electrónica" },
  { href: "/servicos/solar", label: "Sistemas de Energia Solar" },
];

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
        <Reveal>
        <div>
          <div className="flex items-center gap-2">
            <svg className="w-10 h-10">
              <use href="#logo" />
            </svg>
            <span className="font-display font-bold text-2xl">UmZero</span>
          </div>
          <p className="mt-3 text-white/80">
            {t(
              "Soluções integradas de engenharia e tecnologia para um futuro mais conectado.",
            )}
          </p>
        </div>
        </Reveal>
        <Reveal delay={60}>
        <div>
          <h3 className="text-white text-base">{t("Links Rápidos")}</h3>
          <ul className="mt-3 space-y-2 text-white/80">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-block transition hover:text-white hover:translate-x-1"
                >
                  {t(link.label)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        </Reveal>
        <Reveal delay={120}>
        <div>
          <h3 className="text-white text-base">{t("Os Nossos Serviços")}</h3>
          <ul className="mt-3 space-y-2 text-white/80">
            {SERVICES.map((service) => (
              <li key={service.href}>
                <a
                  href={service.href}
                  className="inline-block transition hover:text-white hover:translate-x-1"
                >
                  {t(service.label)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        </Reveal>
        <Reveal delay={180}>
        <div className="space-y-3 text-white/90">
          <p className="flex gap-2">
            <svg className="w-5 h-5">
              <use href="#i-mail" />
            </svg>
            info@umzero.co.mz
          </p>
          <p className="flex gap-2">
            <svg className="w-5 h-5">
              <use href="#i-tel" />
            </svg>
            +258 84 123 4567
          </p>
          <p className="flex gap-2">
            <svg className="w-5 h-5">
              <use href="#i-pin" />
            </svg>
            {t("Maputo, Moçambique")}
          </p>
        </div>
        </Reveal>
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
