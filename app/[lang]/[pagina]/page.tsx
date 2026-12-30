import type { Metadata } from "next";
import Footer from "@/components/Footer";
import LangToggle from "@/components/LangToggle";
import ThemeToggle from "@/components/ThemeToggle";
import { PRIVACY } from "@/content/privacy";
import { SEO } from "@/content/seo";
import { LOCALES, type Locale } from "@/content/types";
import { UI_LABELS } from "@/content/ui";
import { localize, toLocale } from "@/lib/i18n";
import { languageAlternates, localePath } from "@/lib/site";

type Props = { params: Promise<{ lang: string; pagina: string }> };

/**
 * La política de privacidad. El segmento es dinámico solo para que se llame distinto en cada idioma:
 * salen /es/privacidad y /en/privacy del build y cualquier otra dirección es 404.
 */
export function generateStaticParams({ params }: { params: { lang: string } }) {
  return [{ pagina: PRIVACY.slug[toLocale(params.lang)] }];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = toLocale((await params).lang);
  const { title, description } = localize(PRIVACY, lang);
  const url = localePath(lang, PRIVACY.slug);
  const fullTitle = `${title} · ${SEO.person.name}`;

  // openGraph y twitter se reemplazan enteros, no se mezclan con los del layout.
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url, languages: languageAlternates(PRIVACY.slug) },
    openGraph: { type: "website", url, siteName: SEO.person.name, title: fullTitle, description },
    twitter: { card: "summary", title: fullTitle, description },
  };
}

export default async function PrivacyPage({ params }: Props) {
  const lang = toLocale((await params).lang);
  const { title, intro, effective, emailLabel, email, sections } = localize(PRIVACY, lang);
  const ui = localize(UI_LABELS, lang);
  const paths = Object.fromEntries(
    LOCALES.map((locale) => [locale, localePath(locale, PRIVACY.slug)])
  ) as Record<Locale, string>;

  return (
    <>
      <a href="#contenido" className="skip-link">
        {ui.skipLink}
      </a>

      <header className="nav">
        <a className="mark" href={localePath(lang)} aria-label={ui.homeLabel}>
          JV
        </a>
        <LangToggle lang={lang} label={ui.langLabel} paths={paths} />
        <ThemeToggle toLight={ui.themeToLight} toDark={ui.themeToDark} />
      </header>

      <main id="contenido" className="wrap legal">
        <h1 className="h2">{title}</h1>
        <p className="intro">{intro}</p>
        <p className="mono legal-date">{effective}</p>

        {sections.map((section) => (
          <section key={section.title} className="legal-part">
            <h2>{section.title}</h2>
            <div>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.showEmail && (
                <p>
                  {emailLabel} <a href={email.href}>{email.value}</a>
                </p>
              )}
            </div>
          </section>
        ))}
      </main>

      <Footer lang={lang} />
    </>
  );
}
