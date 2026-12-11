import type { ImageMetadata } from "astro";
import { projects, type PhotoEntry, type ProjectEntry } from "../data/projects";

const files = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/projects/*/*.{jpg,jpeg,png,webp,avif}",
  { eager: true },
);

function image(slug: string, file: string): ImageMetadata {
  const mod = files[`../assets/projects/${slug}/${file}`];
  if (!mod) throw new Error(`Image introuvable : src/assets/projects/${slug}/${file}`);
  return mod.default;
}

export interface Photo extends PhotoEntry {
  index: number;
  number: string;
  title: string;
  alt: string;
  image: ImageMetadata;
  path: string;
}

export interface Project extends Omit<ProjectEntry, "photos" | "cover"> {
  path: string;
  coverImage: ImageMetadata;
  photos: Photo[];
  /** Résumé court (≤ 160 caractères) pour la meta description. */
  summary: string;
  /** Ligne de métadonnées factuelles : lieu · année · support · nb photos. */
  facts: string[];
}

const pad = (n: number) => String(n).padStart(2, "0");

function summarize(p: ProjectEntry): string {
  if (p.description) {
    const text = p.description.replace(/\s+/g, " ").trim();
    if (text.length <= 158) return text;
    const cut = text.slice(0, 155);
    return cut.slice(0, cut.lastIndexOf(" ")) + "…";
  }
  const where = p.place ? ` (${p.place})` : "";
  const when = p.year ? `, ${p.year}` : "";
  const medium = p.medium ? ` en ${p.medium}` : "";
  return `« ${p.title} »${where} : série de ${p.photos.length} photographies${medium}${when}, par Thomas Le Jouan.`;
}

export const PROJECTS: Project[] = projects.map((p) => {
  const path = `/${p.slug}`;
  const photos = p.photos.map((ph, i): Photo => {
    const title = ph.title ?? `${p.title} n° ${pad(i + 1)}`;
    return {
      ...ph,
      index: i,
      number: pad(i + 1),
      title,
      alt: ph.alt ?? `${p.title}${p.place && !p.title.includes(p.place) ? `, ${p.place}` : ""} — photographie ${i + 1} sur ${p.photos.length}`,
      image: image(p.slug, ph.file),
      path: `${path}/${i + 1}`,
    };
  });
  const facts = [
    p.place,
    p.year ? String(p.year) : undefined,
    p.medium ? (p.medium === "argentique" ? "Argentique" : "Numérique") : undefined,
    `${photos.length} photographies`,
  ].filter(Boolean) as string[];
  const { cover, photos: _ignored, ...rest } = p;
  return { ...rest, path, coverImage: image(p.slug, cover), photos, summary: summarize(p), facts };
});

/** Largeurs à générer, sans jamais agrandir l'original. */
export function widthsFor(img: ImageMetadata, candidates: number[]): number[] {
  const w = candidates.filter((c) => c < img.width);
  return [...w, img.width];
}
