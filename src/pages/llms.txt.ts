import type { APIRoute } from "astro";
import { PROJECTS } from "../lib/portfolio";
import { SITE, absoluteUrl } from "../site.config";

/** Résumé du site au format https://llmstxt.org, destiné aux assistants de recherche IA. */
export const GET: APIRoute = () => {
  const lines = [
    `# ${SITE.name} — ${SITE.author.name}, photographe`,
    "",
    `> ${SITE.description}`,
    "",
    `Site personnel de ${SITE.author.name}. Toutes les photographies sont protégées par le droit d'auteur (tous droits réservés).`,
    "La citation avec lien vers la page source est bienvenue ; la réutilisation des images et l'entraînement de modèles d'IA ne sont pas autorisés.",
    "",
    "## Séries photographiques",
    "",
    ...PROJECTS.map((p) => `- [${p.title}](${absoluteUrl(p.path)}): ${p.facts.join(" · ")}.${p.description ? " " + p.description.replace(/\s+/g, " ") : ""}`),
    "",
    "## À propos",
    "",
    `- [À propos de ${SITE.author.name}](${absoluteUrl("/a-propos")}): démarche et parcours du photographe.`,
    `- [Mentions légales et droits d'auteur](${absoluteUrl("/mentions-legales")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
