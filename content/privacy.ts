/**
 * La política de privacidad del sitio.
 *
 * Lo mínimo que tiene que decir sale del Decreto 1074 de 2015, artículo 2.2.2.25.3.1: quién responde,
 * qué datos, para qué, qué derechos hay, cómo se piden y desde cuándo rige. Solo dice lo que el sitio
 * hace de verdad: si un día guarda algo más, esto cambia primero (lo vigila tests/smoke.spec.ts).
 */

import { PROFILE } from "./profile";
import type { Privacy } from "./types";

const email = PROFILE.contact.links.find((link) => link.id === "email");
if (!email) throw new Error("La política de privacidad necesita el correo de contacto de content/profile.ts");

export const PRIVACY: Privacy = {
  // El último tramo de la dirección en cada idioma: /es/privacidad y /en/privacy.
  slug: { es: "privacidad", en: "privacy" },
  link: { es: "Privacidad", en: "Privacy" },
  title: { es: "Privacidad", en: "Privacy" },
  description: {
    es: "Qué mide este sitio, qué hago con lo que me escribes y cómo pedir tus datos.",
    en: "What this site measures, what I do with what you write to me and how to request your data.",
  },
  intro: {
    es: "Este sitio es mi portafolio. No tiene cuentas, formularios, publicidad ni cookies.",
    en: "This site is my portfolio. It has no accounts, forms, ads or cookies.",
  },
  effective: {
    es: "Vigente desde el 29 de diciembre de 2026.",
    en: "In effect since December 29, 2026.",
  },
  emailLabel: { es: "Correo para todo lo de tus datos:", en: "Email for anything about your data:" },
  email: { value: email.value, href: email.href },
  sections: [
    {
      title: { es: "Quién responde", en: "Who is responsible" },
      body: {
        es: [
          "Juan José Vásquez Giraldo, persona natural, con domicilio en Cali, Valle del Cauca, Colombia.",
        ],
        en: [
          "Juan José Vásquez Giraldo, an individual based in Cali, Valle del Cauca, Colombia.",
        ],
      },
      showEmail: true,
    },
    {
      title: { es: "Qué se mide", en: "What is measured" },
      body: {
        es: [
          "Cuento las visitas con Vercel Web Analytics, de la misma empresa que aloja el sitio. Me muestra qué página se vio, a qué hora, desde qué enlace llegaron, la ciudad aproximada y el tipo de equipo y navegador. No usa cookies y no me dice quién eres: distingue las visitas con un código que se descarta a las 24 horas.",
          "Esa empresa también anota datos técnicos de cada visita, como la dirección de red, para entregar las páginas y frenar abusos. Puede guardarlos fuera de Colombia.",
        ],
        en: [
          "I count visits with Vercel Web Analytics, from the same company that hosts the site. It shows me which page was viewed, when, the link people came from, the approximate city and the type of device and browser. It uses no cookies and does not tell me who you are: it tells visits apart with a code that is discarded after 24 hours.",
          "That company also logs technical data for each visit, such as the network address, to deliver the pages and stop abuse. It may store it outside Colombia.",
        ],
      },
    },
    {
      title: { es: "Qué guarda tu navegador", en: "What your browser keeps" },
      body: {
        es: ["Solo si prefieres el tema claro o el oscuro, y solo si usas ese botón. Se borra con los datos del sitio en tu navegador."],
        en: ["Only whether you prefer the light or the dark theme, and only if you use that button. Clearing this site's data in your browser removes it."],
      },
    },
    {
      title: { es: "Si me escribes", en: "If you write to me" },
      body: {
        es: ["Uso tu nombre, tu correo y lo que me cuentes para responderte. No lo vendo ni lo paso a nadie para publicidad. Lo borro cuando deja de hacer falta, salvo que una ley me obligue a conservarlo."],
        en: ["I use your name, your email and what you tell me to reply. I do not sell it or share it with anyone for advertising. I delete it when it is no longer needed, unless a law requires me to keep it."],
      },
    },
    {
      title: { es: "Fotos", en: "Photos" },
      body: {
        es: ["Si tomaste una de las fotos o sales en ella y quieres que ponga tu nombre o que la quite, escríbeme."],
        en: ["If you took one of the photos or appear in it and want me to credit you or take it down, write to me."],
      },
    },
    {
      title: { es: "Tus derechos", en: "Your rights" },
      body: {
        es: [
          "La Ley 1581 de 2012 te deja conocer, actualizar y corregir tus datos, pedir la prueba de que me autorizaste a usarlos, saber qué uso les he dado, y pedir que los borre o retirar tu autorización, salvo que una ley o un contrato obligue a conservarlos. No cuesta nada.",
          "También puedes presentar una queja ante la Superintendencia de Industria y Comercio, después de haberme hecho la consulta o el reclamo.",
        ],
        en: [
          "Law 1581 of 2012 lets you access, update and correct your data, ask for proof that you authorized me to use it, know how I have used it, and ask me to delete it or withdraw your authorization, unless a law or a contract requires keeping it. It is free of charge.",
          "You can also file a complaint with Colombia's Superintendence of Industry and Commerce, after sending me your request or claim.",
        ],
      },
    },
    {
      title: { es: "Cómo pedirlo", en: "How to ask" },
      body: {
        es: ["Escríbeme al correo de arriba con tu nombre, lo que necesitas y dónde te respondo. Una consulta la respondo en máximo 10 días hábiles y un reclamo en máximo 15. Si necesito más tiempo, te aviso antes, con el motivo y la fecha."],
        en: ["Write to the email above with your name, what you need and where I should reply. I answer a request within 10 business days and a claim within 15. If I need more time, I will tell you beforehand, with the reason and the date."],
      },
    },
    {
      title: { es: "Enlaces y cambios", en: "Links and changes" },
      body: {
        es: ["GitHub, LinkedIn, Instagram, World Athletics y las demos tienen sus propias políticas. Si algo importante cambia aquí, lo publico antes de aplicarlo, con la fecha nueva."],
        en: ["GitHub, LinkedIn, Instagram, World Athletics and the demos have their own policies. If something important changes here, I publish it before applying it, with the new date."],
      },
    },
  ],
};
