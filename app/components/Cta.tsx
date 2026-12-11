"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { useLanguage } from "./LanguageProvider";

export default function Cta() {
  const { t } = useLanguage();

  return (
    <Reveal className="max-w-7xl mx-auto px-5 pb-16">
      <div
        id="cta"
        className="relative overflow-hidden rounded-2xl p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-5"
        style={{ background: "#DCEEFF" }}
      >
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/images/camera.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg,rgba(255,255,255,.9) 0%,rgba(220,238,255,.88) 45%,rgba(135,201,242,.45) 100%)",
          }}
          aria-hidden="true"
        ></div>
        <div className="relative">
          <h2 className="text-2xl" style={{ color: "#073B83" }}>
            {t("Tem um projecto em mente?")}
          </h2>
          <p className="mt-1 text-sm" style={{ color: "#263746" }}>
            {t(
              "Fale connosco. Estamos prontos para ajudar a transformar as suas ideias em soluções.",
            )}
          </p>
        </div>
        <Link
          href="/contactos"
          className="btn bg-white shrink-0 justify-center relative"
          style={{ color: "#073B83" }}
        >
          {t("Contacte-nos")}{" "}
          <svg className="w-4 h-4">
            <use href="#i-arr" />
          </svg>
        </Link>
      </div>
    </Reveal>
  );
}
