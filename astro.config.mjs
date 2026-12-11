// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://zetoonisback.com",
  // Site 100 % statique : chaque page est un fichier HTML complet, lisible
  // par tous les robots (moteurs de recherche et IA) sans exécuter de JavaScript.
  output: "static",
  trailingSlash: "never",
  build: {
    format: "file",
    inlineStylesheets: "always",
  },
  prefetch: false,
  image: {
    // Les métadonnées EXIF sont supprimées des images générées (sharp).
    service: { entrypoint: "astro/assets/services/sharp" },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Inter",
      cssVariable: "--font-inter",
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
      options: {
        variants: [
          {
            src: ["@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"],
            weight: "100 900",
            style: "normal",
            display: "swap",
          },
        ],
      },
    },
  ],
  security: {
    // Content-Security-Policy avec empreintes (hashes) des scripts et styles,
    // injectée dans chaque page. Complétée par les en-têtes de vercel.json.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "manifest-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "upgrade-insecure-requests",
      ],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
