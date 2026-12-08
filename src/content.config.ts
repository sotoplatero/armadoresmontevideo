// 1. Import utilities from `astro:content`
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada entrada vive en src/content/<colección>/<slug>/index.md: el id es la carpeta.
const loader = (base: string) =>
  glob({ pattern: '*/index.{md,mdx}', base, generateId: ({ entry }) => entry.split('/')[0] });

// 2. Define your collection(s)
const blog = defineCollection({
  loader: loader('./src/content/blog'),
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
  loader: loader('./src/content/services'),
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