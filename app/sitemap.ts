import type { MetadataRoute } from "next";
import { PRIVACY } from "@/content/privacy";
import { LOCALES } from "@/content/types";
import { languageAlternates, localePath, siteUrl } from "@/lib/site";

// Una entrada por página e idioma, y cada una lista a todas (ella incluida) como
// alternativas: es lo que pide Google para que el hreflang cuente desde el
// sitemap igual que desde el <head>. Sin lastModified: una fecha que cambia en
// cada build diría que todo cambió aunque no.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();

  return [undefined, PRIVACY.slug].flatMap((slug) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(slug)).map(([hreflang, path]) => [
        hreflang,
        new URL(path, base).href,
      ])
    );

    return LOCALES.map((locale) => ({
      url: new URL(localePath(locale, slug), base).href,
      alternates: { languages },
    }));
  });
}
