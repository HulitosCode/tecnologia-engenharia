"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { useLanguage } from "./LanguageProvider";
import { serviceDetails, serviceSlugs, type Bilingual } from "./serviceDetails";
import { PROJECT_FILES } from "./projectImages";

const PROJECTS = serviceSlugs.flatMap((slug) => {
  const data = serviceDetails[slug];
  return data.pr.map(([img, title, desc]) => ({
    slug,
    category: data.eb,
    img,
    title,
    desc,
  }));
});

export default function Projects() {
  const { lang, t } = useLanguage();
  const tx = (b: Bilingual) => b[lang];

  return (
    <div className="max-w-7xl mx-auto px-5 py-16">
      <Reveal className="text-center">
        <p className="text-sm font-medium text-tech">{t("Os Nossos Projectos")}</p>
        <h2 className="mt-2 text-2xl md:text-3xl">{t("Conheça as nossas capacidades")}</h2>
      </Reveal>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.title.pt} className="h-full" delay={(i % 3) * 80}>
            <article className="group bg-card border bd rounded-xl overflow-hidden card-hover h-full flex flex-col">
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={`/images/${PROJECT_FILES[project.img]}`}
                  alt={tx(project.title)}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="zoom-img object-cover"
                  style={
                    project.img === "lp2"
                      ? { objectPosition: "50% 30%" }
                      : undefined
                  }
                />
              </div>
              <div className="p-4 flex flex-col flex-1">
                <p className="text-xs font-semibold tracking-wide text-tech uppercase">
                  {tx(project.category)}
                </p>
                <h3 className="mt-1 text-sm">{tx(project.title)}</h3>
                <p className="text-xs t2 mt-1">{tx(project.desc)}</p>
                <Link
                  href={`/servicos/${project.slug}`}
                  className="mt-auto pt-3 inline-flex gap-1 items-center text-sm font-medium text-tech [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-1"
                >
                  {t("Saber Mais")}{" "}
                  <svg className="w-4 h-4">
                    <use href="#i-arr" />
                  </svg>
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
