"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

const PROJECTS = [
  { img: "/images/vendix.png", label: "Projecto Web" },
  { img: "/images/pro.jpg", label: "Identidade Visual" },
  { img: "/images/security-hero.jpg", label: "Soluções de Segurança" },
  { img: "/images/solar1.jpg", label: "Energia Solar" },
];

export default function Projects() {
  const { t } = useLanguage();

  return (
    <div className="max-w-6xl mx-auto px-5 py-16">
      <div className="text-center">
        <p className="text-sm font-medium text-tech">{t("Os Nossos Projectos")}</p>
        <h2 className="mt-2 text-2xl md:text-3xl">{t("Conheça as nossas capacidades")}</h2>
      </div>
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {PROJECTS.map((project) => (
          <Link
            key={project.label}
            href="/servicos"
            className="rounded-xl overflow-hidden border bd block"
          >
            <div className="relative h-32" aria-hidden="true">
              <Image
                src={project.img}
                alt=""
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
                style={
                  project.img === "/images/security.jpg"
                    ? { objectPosition: "22% 40%" }
                    : undefined
                }
              />
            </div>
            <p className="bg-deep text-white text-sm px-3 py-2">{t(project.label)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
