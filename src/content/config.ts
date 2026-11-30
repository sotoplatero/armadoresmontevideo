// 1. Import utilities from `astro:content`
import { z, defineCollection } from 'astro:content';

// 2. Define your collection(s)
const blog = defineCollection({
  schema: z.object({
    title: z.string(),
    // Título corto para la etiqueta <title> (el `title` se usa como H1).
    seoTitle: z.string().optional(),
    description: z.string(),
    date: z.string().transform(str => new Date(str)),
    // Fecha de última edición real del contenido (dateModified y lastmod del sitemap).
    updated: z.string().transform(str => new Date(str)).optional(),
    category: z.string(),
  }),
});

const services = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    menu: z.string(),
    // Título corto para la etiqueta <title> (el `title` se usa como H1).
    seoTitle: z.string().optional(),
    // Fecha de última edición real del contenido (lastmod del sitemap).
    updated: z.string().optional(),
    // Precio de referencia que se muestra en la grilla de servicios de la home.
    priceLabel: z.string().optional(),
  }),
});

// 3. Export a single `collections` object to register your collection(s)
//    This key should match your collection directory name in "src/content"
export const collections = {
  blog, services,
};