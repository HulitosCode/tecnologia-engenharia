"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { WA, ui } from "./translations";

const NAV = [
  { id: "home", label: "Home" },
  { id: "servicos", label: "Serviços" },
  { id: "sobre", label: "Sobre Nós" },
  { id: "contactos", label: "Contactos" },
];

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const waHref = `https://wa.me/${WA}?text=${encodeURIComponent(ui[lang].wa)}`;

  return (
    <header
      className="sticky top-0 z-20 bg-card/95 backdrop-blur border-b bd"
      style={{ paddingTop: "env(safe-area-inset-top,0px)" }}
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2" aria-label="UmZero Engenharia e Tecnologia">
          <svg className="w-10 h-10">
            <use href="#logo" />
          </svg>
          <span className="leading-none">
            <span
              className="block font-display font-bold text-2xl"
              style={{
                background: "linear-gradient(90deg,#073B83,#10BCEB)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              UmZero
            </span>
            <span
              className="block text-[9px] font-display font-semibold tracking-wide text-deep"
              style={{ color: "var(--title)" }}
            >
              {t("ENGENHARIA E TECNOLOGIA")}
            </span>
          </span>
        </a>
        <nav className="hidden md:flex gap-8" aria-label="Principal">
          {NAV.map(({ id, label }) => (
            <a key={id} className={`navl ${active === id ? "act" : ""}`} href={`#${id}`}>
              {t(label)}
            </a>
          ))}
        </nav>
        <div
          className="flex text-xs font-medium border bd rounded-full overflow-hidden"
          role="group"
          aria-label="Idioma / Language"
        >
          <button
            data-lang="pt"
            aria-pressed={lang === "pt"}
            onClick={() => setLang("pt")}
            className={`px-3 py-1.5 ${lang === "pt" ? "lg-on" : ""}`}
          >
            PT
          </button>
          <button
            data-lang="en"
            aria-pressed={lang === "en"}
            onClick={() => setLang("en")}
            className={`px-3 py-1.5 ${lang === "en" ? "lg-on" : ""}`}
          >
            EN
          </button>
        </div>
        <a
          href={waHref}
          target="_blank"
          rel="noopener"
          className="btn btn-p hidden md:inline-flex whitespace-nowrap shrink-0"
        >
          {t("Solicitar Orçamento")}{" "}
          <svg className="w-4 h-4">
            <use href="#i-arr" />
          </svg>
        </a>
        <button
          className="md:hidden p-2"
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
      {open && (
        <nav
          className="md:hidden border-t bd px-5 py-3 flex flex-col gap-3 bg-card"
          aria-label="Móvel"
        >
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              className={`navl ${active === id ? "act" : ""}`}
              href={`#${id}`}
              onClick={() => setOpen(false)}
            >
              {t(label)}
            </a>
          ))}
          <a
            href={waHref}
            target="_blank"
            rel="noopener"
            className="btn btn-p w-full justify-center whitespace-nowrap min-h-[48px] text-base"
            onClick={() => setOpen(false)}
          >
            {t("Solicitar Orçamento")}
          </a>
        </nav>
      )}
    </header>
  );
}
