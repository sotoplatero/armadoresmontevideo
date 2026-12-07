// Redirección 301 permanente. Ciudad de la Costa dejó de atenderse (dic. 2026).
export const prerender = false;

import type { APIRoute } from "astro";

export const ALL: APIRoute = () => new Response(null, { status: 301, headers: { Location: "/precios/" } });
