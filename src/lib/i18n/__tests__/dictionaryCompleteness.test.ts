/**
 * Ensures DE and EN dictionaries share the same structure.
 * Catches missing translations early at build/test time.
 */
import de from "@/lib/i18n/dictionaries/de";
import en from "@/lib/i18n/dictionaries/en";

type AnyObject = Record<string, unknown>;

/**
 * Recursively collects all object keys (dot-notation).
 * Stops at arrays — only the array key itself is collected,
 * not indices (array lengths can differ by locale intent).
 */
function collectKeys(obj: AnyObject, prefix = ""): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (
      typeof value === "object" &&
      value !== null &&
      !Array.isArray(value)
    ) {
      return [fullKey, ...collectKeys(value as AnyObject, fullKey)];
    }
    return [fullKey];
  });
}

describe("Dictionary completeness", () => {
  const deKeys = collectKeys(de as unknown as AnyObject);
  const enKeys = collectKeys(en as unknown as AnyObject);

  it("all DE keys exist in EN", () => {
    const enKeySet = new Set(enKeys);
    const missing = deKeys.filter((k) => !enKeySet.has(k));
    expect(missing).toEqual([]);
  });

  it("all EN keys exist in DE", () => {
    const deKeySet = new Set(deKeys);
    const missing = enKeys.filter((k) => !deKeySet.has(k));
    expect(missing).toEqual([]);
  });

  it("nav section has all required keys", async () => {
    const requiredNavKeys = ["hero", "about", "techStack", "werdegang", "contact"];
    for (const key of requiredNavKeys) {
      expect(de.nav).toHaveProperty(key);
      expect(en.nav).toHaveProperty(key);
    }
  });

  it("accessibility section has all required labels", () => {
    const requiredA11yKeys = [
      "skipToMain",
      "openMenu",
      "closeMenu",
      "switchLanguage",
      "currentLanguage",
      "github",
      "linkedin",
      "email",
    ];
    for (const key of requiredA11yKeys) {
      expect(de.accessibility).toHaveProperty(key);
      expect(en.accessibility).toHaveProperty(key);
    }
  });

  it("timeline entries exist in both locales", () => {
    expect(de.timeline.entries.length).toBeGreaterThan(0);
    expect(en.timeline.entries.length).toBe(de.timeline.entries.length);
  });

  it("techStack categories have the same count in both locales", () => {
    expect(en.techStack.categories.length).toBe(de.techStack.categories.length);
  });
});
