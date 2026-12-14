"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_AREAS } from "@/content/site";
import { WA, ui } from "@/content/translations";
import Hero from "./Hero";
import { Icon } from "./Icons";
import { useLanguage } from "./LanguageProvider";

export default function Contact() {
  const { lang, t } = useLanguage();
  const [msg, setMsg] = useState<{ text: string; color: string }>({
    text: "",
    color: "",
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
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
    const text =
      (en ? "Hello UmZero! My name is " : "Olá UmZero! O meu nome é ") +
      name +
      ".\n" +
      (en ? "Service: " : "Serviço: ") +
      t(servicePt) +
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
    form.reset();
  }

  return (
    <section id="contactos">
      <Hero
        image="/images/solar-hero.jpg"
        eyebrow={t("Contactos")}
        title={t("Tem um projecto em mente?")}
        text={t(
          "Fale connosco. Estamos prontos para ajudar a transformar as suas ideias em soluções.",
        )}
      />

      <div className="max-w-7xl mx-auto px-5 py-14 grid md:grid-cols-5 gap-8">
        <form
          id="cf"
          className="md:col-span-3 h-full bg-card border bd rounded-2xl p-6 space-y-4"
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
              {CONTACT_AREAS.map((area) => (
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
            {t("Enviar pelo WhatsApp")} <Icon id="i-arr" className="w-4 h-4" />
          </button>
          <p
            className="text-sm"
            role="status"
            aria-live="polite"
            style={{ color: msg.color }}
          >
            {msg.text}
          </p>
        </form>

        <aside className="md:col-span-2 bg-alt rounded-2xl p-6 space-y-5 self-start">
          <h2 className="text-lg">{t("Informações de contacto")}</h2>
          <p className="flex gap-3 text-sm">
            <Icon id="i-mail" className="w-5 h-5 text-tech shrink-0" />
            info@umzero.co.mz
          </p>
          <p className="flex gap-3 text-sm">
            <Icon id="i-tel" className="w-5 h-5 text-tech shrink-0" />
            +258 84 123 4567
          </p>
          <p className="flex gap-3 text-sm">
            <Icon id="i-pin" className="w-5 h-5 text-tech shrink-0" />
            {t("Maputo, Moçambique")}
          </p>
        </aside>
      </div>
    </section>
  );
}
