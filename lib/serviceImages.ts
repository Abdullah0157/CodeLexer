import { readdirSync } from "fs";
import { join } from "path";

/**
 * serviceImageMap — reads /public/services at build time and returns
 * slug → public path for any render that exists. Lets ServiceCard show
 * a real image only when the file is present (no 404s, no wasted
 * requests). Drop <slug>.png|jpg|webp into public/services and rebuild.
 */
export function serviceImageMap(): Record<string, string> {
  try {
    const dir = join(process.cwd(), "public", "services");
    const out: Record<string, string> = {};
    for (const f of readdirSync(dir)) {
      const m = /^(.+)\.(png|jpe?g|webp|avif)$/i.exec(f);
      if (m) out[m[1]] = `/services/${f}`;
    }
    return out;
  } catch {
    return {};
  }
}
