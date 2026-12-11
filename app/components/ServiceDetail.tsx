"use client";

import Image from "next/image";
import { useLanguage } from "./LanguageProvider";
import { WA, ui } from "./translations";
import type { Bilingual, ServiceDetailData } from "./serviceDetails";

const FILES: Record<string, string> = {
  hsec: "security-hero.jpg",
  hdig: "digital-hero.jpg",
  hsol: "solar-hero.jpg",
  smon: "security-monitor.jpg",
  ddesk: "digital-desk.jpg",
  shouse: "solar-house.jpg",
  sp1: "security-project-1.jpg",
  sp2: "security-project-2.jpg",
  sp3: "security-project-3.jpg",
  dp1: "digital-project-1.jpg",
  dp2: "digital-project-2.jpg",
  dp3: "digital-project-3.jpg",
  lp1: "solar-project-1.jpg",
  lp2: "solar-project-2.jpg",
  lp3: "solar-project-3.jpg",
};

export default function ServiceDetail({ data }: { data: ServiceDetailData }) {
  const { lang, t } = useLanguage();
  const tx = (b: Bilingual) => b[lang];
  const waHref = `https://wa.me/${WA}?text=${encodeURIComponent(ui[lang].wa)}`;
  const btnBg = data.acc === "#073B83" ? "#087BCB" : data.acc;
  const heroImg = `/images/${FILES[data.hero]}`;

  return (
    <section>
      <div className="heroBg relative overflow-hidden">
        <div className="hero-img" aria-hidden="true">
          <Image
            src={heroImg}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-5 py-16 md:py-24">
          <p
            className="text-sm font-medium flex items-center gap-3"
            style={{ color: "#087BCB" }}
          >
            <span className="w-10 h-px bg-tech"></span>
            {tx(data.eb)}
          </p>
          <h1 className="mt-4 text-3xl md:text-5xl leading-tight max-w-lg">{tx(data.h1)}</h1>
          <p className="mt-4 t2 max-w-md leading-relaxed">{tx(data.p)}</p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener"
            className="btn btn-p mt-7"
            style={{ background: btnBg }}
          >
            {t("Solicitar Orçamento")}{" "}
            <svg className="w-4 h-4">
              <use href="#i-arr" />
            </svg>
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 pt-14">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wide text-tech uppercase">{tx(data.se)}</p>
          <h2 className="mt-2 text-2xl md:text-3xl">{tx(data.sh)}</h2>
          <p className="mt-2 text-sm t2">{tx(data.ss)}</p>
        </div>
        <div
          className={`mt-8 grid sm:grid-cols-2 ${
            data.cards.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"
          } gap-4`}
        >
          {data.cards.map(([icon, title, desc]) => (
            <div key={title.pt} className="bg-alt border bd rounded-xl p-5 text-center">
              <svg className="w-10 h-10 mx-auto" style={{ color: data.acc }}>
                <use href={`#i-${icon}`} />
              </svg>
              <h3 className="mt-3 text-sm">{tx(title)}</h3>
              <p className="mt-2 text-xs t2">{tx(desc)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 py-14 grid md:grid-cols-2 gap-8 items-center">
        <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden" aria-hidden="true">
          <Image
            src={`/images/${FILES[data.wi]}`}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-xs font-semibold tracking-wide text-tech uppercase">{tx(data.we)}</p>
          <h2 className="mt-2 text-2xl md:text-3xl">{tx(data.wh)}</h2>
          <p className="mt-3 text-sm t2 leading-relaxed">{tx(data.wp)}</p>
          <ul className="mt-5 space-y-2 text-sm">
            {data.wl.map((item) => (
              <li key={item.pt} className="flex gap-3 items-center">
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "#087BCB" }}
                >
                  <svg className="w-3 h-3 text-white">
                    <use href="#i-chk" />
                  </svg>
                </span>
                {tx(item)}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 pb-14">
        <p className="text-xs font-semibold tracking-wide text-tech uppercase">{tx(data.pe)}</p>
        <h2 className="mt-2 text-2xl md:text-3xl">{tx(data.ph)}</h2>
        <p className="mt-1 text-sm t2">{tx(data.ps)}</p>
        <div className="mt-6 grid md:grid-cols-3 gap-5">
          {data.pr.map(([img, title, desc]) => (
            <article key={title.pt} className="bg-card border bd rounded-xl overflow-hidden">
              <div className="relative h-36" aria-hidden="true">
                <Image
                  src={`/images/${FILES[img]}`}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-sm">{tx(title)}</h3>
                <p className="text-xs t2 mt-1">{tx(desc)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 pb-16">
        <div className="relative overflow-hidden rounded-2xl p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="absolute inset-0" aria-hidden="true">
            <Image src={heroImg} alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg,rgba(7,59,131,.86),rgba(8,123,203,.58) 60%,rgba(16,188,235,.28))",
            }}
            aria-hidden="true"
          ></div>
          <div className="relative">
            <h2 className="text-2xl" style={{ color: "#fff" }}>
              {tx(data.ct)}
            </h2>
            <p className="mt-1 text-sm" style={{ color: "#e8f4ff" }}>
              {tx(data.cs)}
            </p>
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener"
            className="btn bg-white shrink-0 justify-center relative"
            style={{ color: "#073B83" }}
          >
            {t("Solicitar Orçamento")}{" "}
            <svg className="w-4 h-4">
              <use href="#i-arr" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
