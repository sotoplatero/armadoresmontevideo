import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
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
  integrations: [
    tailwind(),
    mdx(),
    sitemap({
      serialize(item) {
        const lastmod = lastmodByUrl[item.url];
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    icon(),
  ],
});
