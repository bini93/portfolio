import type { Dictionary } from "@/types/dictionary";
import type { Locale } from "./config";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  de: () => import("./dictionaries/de").then((m) => m.default),
  en: () => import("./dictionaries/en").then((m) => m.default),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  const loader = dictionaries[locale];

  if (!loader) {
    console.warn(
      `[getDictionary] Unknown locale "${locale}", falling back to "de".`
    );
    const { default: fallback } = await import("./dictionaries/de");
    return fallback;
  }

  try {
    return await loader();
  } catch (err) {
    console.error(
      `[getDictionary] Failed to load dictionary for locale "${locale}":`,
      err
    );
    // Graceful degradation: fall back to German dictionary
    const { default: fallback } = await import("./dictionaries/de");
    return fallback;
  }
}

