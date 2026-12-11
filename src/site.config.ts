/**
 * Informations globales du site. À compléter : `email` et `sameAs`
 * (liens vers vos profils publics : Instagram, LinkedIn, Behance…).
 * Ces liens renforcent votre identité auprès de Google et des IA.
 */
export const SITE = {
  name: "Zetoon is back",
  url: "https://zetoonisback.com",
  locale: "fr_FR",
  lang: "fr",
  author: {
    name: "Thomas Le Jouan",
    jobTitle: "Photographe",
    /** Adresse de contact publique (affichée dans les mentions légales). */
    email: "",
    /** Profils publics, ex. "https://www.instagram.com/…". */
    sameAs: [] as string[],
  },
  description:
    "Portfolio de photographie de voyage et urbaine de Thomas Le Jouan : séries réalisées au Népal, en Inde, au Moyen-Orient, en Amérique du Nord et du Sud, en numérique et en argentique.",
  /** Licence des photos : tous droits réservés. */
  license: "https://zetoonisback.com/mentions-legales#droits",
  copyrightYear: 2026,
} as const;

export const absoluteUrl = (path: string) => new URL(path, SITE.url).href;
