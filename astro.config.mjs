import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import vercel from "@astrojs/vercel";
import fs from "node:fs";

const SITE_URL = "https://armadoresmontevideo.uy";

// lastmod del sitemap: sale del frontmatter (`updated`, o `date` en el blog).
// Solo se declara cuando hay una fecha real de edición; una fecha de build
// igual para todas las páginas hace que Google ignore el campo.
function contentDates(collection, urlPrefix) {
  const dates = {};
  const dir = new URL(`./src/content/${collection}/`, import.meta.url);
  for (const slug of fs.readdirSync(dir)) {
    const file = new URL(`${slug}/index.md`, dir);
    if (!fs.existsSync(file)) continue;
    const frontmatter = fs.readFileSync(file, "utf8").split(/^---\s*$/m)[1] ?? "";
    const match =
      frontmatter.match(/^updated:\s*"?(\d{4}-\d{2}-\d{2})/m) ??
      frontmatter.match(/^date:\s*"?(\d{4}-\d{2}-\d{2})/m);
    if (match) dates[`${SITE_URL}${urlPrefix}${slug}/`] = match[1];
  }
  return dates;
}

const lastmodByUrl = {
  ...contentDates("services", "/servicio/"),
  ...contentDates("blog", "/blog/"),
};

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  trailingSlash: "always",
  // Todo el sitio sigue siendo estático. Solo corren como función las rutas con
  // `export const prerender = false`: /api/cotizar/ y las redirecciones 301
  // (src/pages/servicio/armado-muebles-domicilio.ts y
  // src/pages/armador-de-muebles-en-ciudad-de-la-costa.ts). No usamos `redirects`
  // de Astro porque con trailingSlash "always" la versión con barra final daba 404.
  adapter: vercel({ maxDuration: 60 }),
  // CSS y JS compatibles con iPhones viejos: sin esto, Vite 8 escribe media queries
  // con sintaxis de rango (`width>=640px`), que iOS < 16.4 no entiende.
  vite: {
    build: {
      target: ["chrome87", "edge88", "firefox78", "safari14"],
      cssTarget: ["chrome87", "edge88", "firefox78", "safari14"],
    },
  },
  integrations: [
    mdx(),
    sitemap({
      // La calculadora queda fuera del sitemap mientras está apagada (ver CALCULADORA_ACTIVA en consts.ts).
      filter: (page) => process.env.PUBLIC_CALCULADORA === "on" || !page.includes("/cotizar/"),
      serialize(item) {
        const lastmod = lastmodByUrl[item.url];
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    icon(),
  ],
});
