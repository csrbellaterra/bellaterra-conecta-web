import type { PriceGuide } from "@/types/content";

/**
 * Vista previa de tarifas SOLO en desarrollo: /empresas?precios=1 y
 * /eventos?precios=1 leen `price-preview.local.json`, excluido de git. Permite
 * revisar el diseño sin publicar importes en el repositorio ni en Sanity.
 */
export async function getLocalPricePreview(doorId: "empresas" | "eventos"): Promise<PriceGuide | undefined> {
  if (process.env.NODE_ENV !== "development") return undefined;
  try {
    const [{ readFile }, path] = await Promise.all([import("node:fs/promises"), import("node:path")]);
    const data = JSON.parse(await readFile(path.join(process.cwd(), "price-preview.local.json"), "utf8")) as Partial<Record<typeof doorId, PriceGuide>>;
    return data[doorId];
  } catch {
    return undefined;
  }
}
