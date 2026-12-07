// Redirección 301 permanente. Página vieja de servicio, reemplazada por la home.
export const prerender = false;

import type { APIRoute } from "astro";

export const ALL: APIRoute = () => new Response(null, { status: 301, headers: { Location: "/" } });
