// Límite de pedidos en memoria, por instancia de la función serverless.
// Es una barrera de "mejor esfuerzo": Vercel puede levantar varias instancias y
// cada una lleva su propia cuenta. La protección fuerte es Turnstile (bots) más
// el tope de gasto mensual configurado en la consola de Anthropic.

interface Window {
  windowMs: number;
  max: number;
}

const hits = new Map<string, number[]>();
let lastSweep = Date.now();

function sweep(now: number, longestWindow: number) {
  if (now - lastSweep < 60_000) return;
  lastSweep = now;
  for (const [key, times] of hits) {
    const fresh = times.filter((t) => now - t < longestWindow);
    if (fresh.length) hits.set(key, fresh);
    else hits.delete(key);
  }
}

/**
 * Registra un pedido para `key` y devuelve los segundos a esperar si supera
 * alguno de los límites (0 si está permitido). Los pedidos rechazados no cuentan.
 */
export function rateLimit(key: string, windows: Window[]): number {
  const now = Date.now();
  const longest = Math.max(...windows.map((w) => w.windowMs));
  sweep(now, longest);

  const times = (hits.get(key) ?? []).filter((t) => now - t < longest);
  for (const w of windows) {
    const inWindow = times.filter((t) => now - t < w.windowMs);
    if (inWindow.length >= w.max) {
      const retryMs = w.windowMs - (now - inWindow[0]);
      hits.set(key, times);
      return Math.ceil(retryMs / 1000);
    }
  }
  times.push(now);
  hits.set(key, times);
  return 0;
}
