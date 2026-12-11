import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";
import { SITE, absoluteUrl } from "../site.config";
import type { Photo, Project } from "./portfolio";

export const PERSON_ID = `${SITE.url}/#person`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export const person = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.author.name,
  alternateName: SITE.name,
  jobTitle: SITE.author.jobTitle,
  url: SITE.url,
  ...(SITE.author.sameAs.length ? { sameAs: SITE.author.sameAs } : {}),
});

export const website = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE.url,
  name: SITE.name,
  description: SITE.description,
  inLanguage: SITE.lang,
  author: { "@id": PERSON_ID },
  publisher: { "@id": PERSON_ID },
});

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

/** Version JPEG optimisée (sans EXIF) à pleine résolution, pour les robots et le partage. */
export async function shareImage(img: ImageMetadata, width = img.width) {
  const out = await getImage({ src: img, format: "jpg", width: Math.min(width, img.width), quality: 82 });
  return { src: out.src, width: Number(out.attributes.width), height: Number(out.attributes.height) };
}

const place = (p: Project) =>
  p.place
    ? {
        "@type": "Place",
        name: p.place,
        ...(p.countryCode ? { address: { "@type": "PostalAddress", addressCountry: p.countryCode } } : {}),
      }
    : undefined;

export async function imageObject(project: Project, photo: Photo) {
  const img = await shareImage(photo.image);
  return {
    "@type": "ImageObject",
    "@id": `${absoluteUrl(photo.path)}#image`,
    name: photo.title,
    description: photo.story ?? photo.alt,
    caption: photo.alt,
    contentUrl: absoluteUrl(img.src),
    url: absoluteUrl(photo.path),
    width: img.width,
    height: img.height,
    encodingFormat: "image/jpeg",
    creator: { "@id": PERSON_ID, "@type": "Person", name: SITE.author.name },
    creditText: SITE.author.name,
    copyrightHolder: { "@id": PERSON_ID },
    copyrightNotice: `© ${SITE.author.name}. Tous droits réservés.`,
    license: SITE.license,
    acquireLicensePage: absoluteUrl("/mentions-legales#droits"),
    ...(project.year ? { dateCreated: String(project.year) } : {}),
    ...(place(project) ? { contentLocation: place(project) } : {}),
    inLanguage: SITE.lang,
  };
}

export async function gallery(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${absoluteUrl(project.path)}#gallery`,
    url: absoluteUrl(project.path),
    name: project.title,
    headline: project.title,
    description: project.description || project.summary,
    inLanguage: SITE.lang,
    author: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    ...(project.year ? { dateCreated: String(project.year) } : {}),
    ...(place(project) ? { contentLocation: place(project) } : {}),
    numberOfItems: project.photos.length,
    image: await Promise.all(project.photos.map((ph) => imageObject(project, ph))),
  };
}
