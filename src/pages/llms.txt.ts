// /llms.txt (https://llmstxt.org): resumen del negocio en Markdown para asistentes de IA.
// Se genera en el build a partir de las mismas fuentes que el sitio (consts.ts y las
// colecciones de contenido), así que precios, zonas y páginas nunca se desalinean.
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import {
  CALCULADORA_ACTIVA,
  SITE,
  TRAVEL_FEE_ZONE_2,
  coverage,
  formatPrice,
  neighborhoods,
  priceList,
} from "../consts";

const WHATSAPP = "https://wa.me/59891961625";

export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).toString();
  const barrios = (zone: 1 | 2 | "excluded") =>
    Object.values(coverage)
      .filter((b) => b.zone === zone)
      .map((b) => b.name)
      .join(", ");

  const services = (await getCollection("services")).sort((a, b) =>
    a.data.menu.localeCompare(b.data.menu, "es"),
  );
  const posts = (await getCollection("blog")).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );

  const lines = [
    "# Armadores Montevideo",
    "",
    "> Servicio de armado de muebles a domicilio en Montevideo, Uruguay. Armamos roperos, placares, camas, cunas, cómodas, escritorios, comedores, racks, estanterías y muebles de cocina, baño y oficina de cualquier marca, en el día y con garantía de 30 días.",
    "",
    "Datos clave:",
    "",
    "- Todos los precios publicados son mínimos (\"desde\"), en pesos uruguayos: desde $400 por mueble (una silla). Son precios de referencia porque cada mueble es diferente: el precio final depende del modelo y se confirma gratis y sin compromiso con una foto por WhatsApp.",
    `- Traslado incluido en la zona 1. En la zona 2 el traslado cuesta ${formatPrice(TRAVEL_FEE_ZONE_2)} fijos por visita. Solo trabajamos dentro del departamento de Montevideo.`,
    "- Visitas en el día según disponibilidad, sin recargo por urgencia.",
    "- Llevamos todas las herramientas y dejamos el lugar limpio.",
    "- Garantía de 30 días: si algo del armado no queda bien, volvemos y lo arreglamos sin costo.",
    "- Pago al final, en efectivo o por Prex, una vez que el mueble está armado y revisado.",
    "- Atención de lunes a sábado, de 9:00 a 19:00. Base en Ciudad Vieja.",
    "- No hacemos carpintería, muebles a medida ni reparaciones.",
    `- Contacto: WhatsApp y teléfono +598 91 961 625 (${WHATSAPP}), email ${SITE.EMAIL}.`,
    "",
    "## Páginas principales",
    "",
    `- [Inicio](${url("/")}): qué armamos, cómo trabajamos y preguntas frecuentes.`,
    `- [Precios](${url("/precios/")}): tabla de precios por mueble y mapa de zonas de cobertura.`,
    `- [Servicios](${url("/servicios/")}): todos los tipos de muebles que armamos.`,
    ...(CALCULADORA_ACTIVA
      ? [`- [Calculadora de precio](${url("/cotizar/")}): subís una foto del mueble y te da un precio estimado.`]
      : []),
    `- [Contacto](${url("/contacto/")}): WhatsApp, teléfono y email.`,
    `- [Nosotros](${url("/nosotros/")}): quiénes somos y cómo trabajamos.`,
    "",
    "## Servicios",
    "",
    ...services.map(
      (s) =>
        `- [${s.data.menu}](${url(`/servicio/${s.id}/`)})${s.data.priceLabel ? ` (${s.data.priceLabel})` : ""}: ${s.data.description}`,
    ),
    "",
    "## Precios desde",
    "",
    "Precios mínimos por mueble: el precio final depende del modelo. Traslado aparte en la zona 2.",
    "",
    ...priceList.map((p) => `- ${p.label}: desde ${formatPrice(p.price)}${p.unit ? ` ${p.unit}` : ""}`),
    "",
    "## Zonas de cobertura",
    "",
    `Mapa interactivo: ${url("/precios/#zonas")}`,
    "",
    `- Zona 1, traslado incluido: ${barrios(1)}.`,
    `- Zona 2, traslado ${formatPrice(TRAVEL_FEE_ZONE_2)} por visita: ${barrios(2)}.`,
    `- Sin servicio: ${barrios("excluded")}, Villa Biarritz y todo lo que está fuera del departamento de Montevideo (Ciudad de la Costa, Canelones, Maldonado).`,
    "",
    "## Barrios con página propia",
    "",
    ...neighborhoods.map(
      (n) =>
        `- [Armador de muebles en ${n.name}](${url(`/armador-de-muebles-en-${n.slug}/`)})${n.extraTravelCharge ? ` (zona 2, traslado ${formatPrice(TRAVEL_FEE_ZONE_2)})` : ""}`,
    ),
    "",
    "## Blog",
    "",
    ...posts.map((p) => `- [${p.data.title}](${url(`/blog/${p.id}/`)}): ${p.data.description.trim()}`),
    "",
    "## Optional",
    "",
    `- [Política de privacidad](${url("/privacidad/")})`,
    `- [Sitemap](${url("/sitemap-index.xml")})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
