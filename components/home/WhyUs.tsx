"use client";

import { WHY_ITEMS } from "@/content/site";
import { Icon } from "../Icons";
import { useLanguage } from "../LanguageProvider";
import SectionHeading from "../SectionHeading";

export default function WhyUs() {
  const { t } = useLanguage();

  return (
    <div className="bg-alt">
      <div className="max-w-7xl mx-auto px-5 py-14 grid lg:grid-cols-5 gap-8 items-center">
        <div className="lg:col-span-2">
          <SectionHeading
            eyebrow={t("Porquê a UmZero?")}
            title={t("Inovação. Fiabilidade. Resultados.")}
            text={t("Compromisso com a qualidade e a excelência em cada projecto.")}
          />
        </div>
        <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {WHY_ITEMS.map((item) => (
            <div key={item.title} className="flex flex-col justify-center">
              <Icon id={item.icon} className="w-9 h-9 mx-auto text-tech" />
              <h3 className="mt-2 text-sm">{t(item.title)}</h3>
              <p className="text-xs t2 mt-1">{t(item.desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
