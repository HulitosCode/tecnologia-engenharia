"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import { useLanguage } from "./LanguageProvider";
import { WA, ui } from "./translations";

const AREAS = [
  "Soluções Digitais",
  "Sistemas de Segurança Electrónica",
  "Sistemas de Energia Solar",
  "Outro",
];

export default function Contact() {
  const { lang, t } = useLanguage();
  const [msg, setMsg] = useState<{ text: string; color: string }>({ text: "", color: "" });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const data = new FormData(f);
    const name = String(data.get("n") ?? "").trim();
    const email = String(data.get("e") ?? "").trim();
    const phone = String(data.get("p") ?? "").trim();
    const servicePt = String(data.get("s") ?? "");
    const message = String(data.get("m") ?? "").trim();

    if (!name || !/\S+@\S+\.\S+/.test(email) || !phone || !message) {
      setMsg({ text: ui[lang].err, color: "#b42318" });
      return;
    }

    const en = lang === "en";
    const s = t(servicePt);
    const text =
      (en ? "Hello UmZero! My name is " : "Olá UmZero! O meu nome é ") +
      name +
      ".\n" +
      (en ? "Service: " : "Serviço: ") +
      s +
      "\n" +
      (en ? "Phone: " : "Contacto: ") +
      phone +
      "\nEmail: " +
      email +
      "\n" +
      (en ? "Message: " : "Mensagem: ") +
      message;
    window.open(
      "https://wa.me/" + WA + "?text=" + encodeURIComponent(text),
      "_blank",
      "noopener",
    );
    setMsg({ text: ui[lang].ok(name), color: "#087BCB" });
    f.reset();
  }

  return (
    <section id="contactos">
      <div className="heroBg relative overflow-hidden">
        <div className="hero-img" aria-hidden="true">
          <Image
            src="/images/solar-hero.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 py-14 md:py-20">
          <p className="text-sm font-medium text-tech flex items-center gap-3">
            <span className="w-10 h-px bg-tech"></span>
            {t("Contactos")}
          </p>
          <h1 className="mt-4 text-3xl md:text-5xl leading-tight max-w-2xl">
            {t("Tem um projecto em mente?")}
          </h1>
          <p className="mt-4 t2 max-w-lg">
            {t(
              "Fale connosco. Estamos prontos para ajudar a transformar as suas ideias em soluções.",
            )}
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-5 py-14 grid md:grid-cols-5 gap-8">
        <Reveal className="md:col-span-3 h-full">
        <form
          id="cf"
          className="h-full bg-card border bd rounded-2xl p-6 space-y-4"
          noValidate
          onSubmit={onSubmit}
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="text-sm">
              {t("Nome")}
              <input name="n" required className="mt-1 w-full rounded-lg px-3 py-2.5" />
            </label>
            <label className="text-sm">
              Email
              <input
                name="e"
                type="email"
                required
                className="mt-1 w-full rounded-lg px-3 py-2.5"
              />
            </label>
          </div>
          <label className="text-sm block">
            {t("Contacto (telefone)")}
            <input
              name="p"
              type="tel"
              required
              className="mt-1 w-full rounded-lg px-3 py-2.5"
            />
          </label>
          <label className="text-sm block">
            {t("Área de interesse")}
            <select name="s" className="mt-1 w-full rounded-lg px-3 py-2.5">
              {AREAS.map((area) => (
                <option key={area} value={area}>
                  {t(area)}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm block">
            {t("Mensagem")}
            <textarea
              name="m"
              rows={5}
              required
              className="mt-1 w-full rounded-lg px-3 py-2.5"
            ></textarea>
          </label>
          <button type="submit" className="btn btn-p">
            {t("Enviar pelo WhatsApp")}{" "}
            <svg className="w-4 h-4">
              <use href="#i-arr" />
            </svg>
          </button>
          <p className="text-sm" role="status" aria-live="polite" style={{ color: msg.color }}>
            {msg.text}
          </p>
        </form>
        </Reveal>
        <Reveal className="md:col-span-2 self-start" delay={120}>
        <aside className="bg-alt rounded-2xl p-6 space-y-5">
          <h2 className="text-lg">{t("Informações de contacto")}</h2>
          <p className="flex gap-3 text-sm">
            <svg className="w-5 h-5 text-tech shrink-0">
              <use href="#i-mail" />
            </svg>
            info@umzero.co.mz
          </p>
          <p className="flex gap-3 text-sm">
            <svg className="w-5 h-5 text-tech shrink-0">
              <use href="#i-tel" />
            </svg>
            +258 84 123 4567
          </p>
          <p className="flex gap-3 text-sm">
            <svg className="w-5 h-5 text-tech shrink-0">
              <use href="#i-pin" />
            </svg>
            {t("Maputo, Moçambique")}
          </p>
        </aside>
        </Reveal>
      </div>
    </section>
  );
}
