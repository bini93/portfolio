import { locales, defaultLocale } from "@/lib/i18n/config";

describe("i18n config", () => {
  it("exports supported locales", () => {
    expect(locales).toEqual(["de", "en"]);
  });

  it("default locale is 'de'", () => {
    expect(defaultLocale).toBe("de");
  });

  it("default locale is included in locales", () => {
    expect(locales).toContain(defaultLocale);
  });
});
