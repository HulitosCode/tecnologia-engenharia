"use client";

import { HOME_PROJECTS } from "@/content/site";
import { useLanguage } from "../LanguageProvider";
import ProjectCard from "../ProjectCard";
import SectionHeading from "../SectionHeading";

export default function Projects() {
  const { t } = useLanguage();

  return (
    <div className="max-w-6xl mx-auto px-5 py-16">
      <SectionHeading
        center
        eyebrow={t("Os Nossos Projectos")}
        title={t("Conheça as nossas capacidades")}
      />
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {HOME_PROJECTS.map((project) => (
          <ProjectCard
            key={project.label}
            image={project.img}
            title={t(project.label)}
            href="/servicos"
            variant="label"
          />
        ))}
      </div>
    </div>
  );
}
