import { getDictionary } from "@/lib/i18n/getDictionary";

describe("getDictionary", () => {
    it("returns the German dictionary for locale 'de'", async () => {
        const dict = await getDictionary("de");
        expect(dict).toBeDefined();
        expect(dict.hero.name).toBe("Biniam Tessema");
    });

    it("returns the English dictionary for locale 'en'", async () => {
        const dict = await getDictionary("en");
        expect(dict).toBeDefined();
        expect(dict.hero.name).toBe("Biniam Tessema");
    });

    it("DE dictionary has expected top-level keys", async () => {
        const dict = await getDictionary("de");
        const expectedKeys = [
            "nav",
            "hero",
            "about",
            "techStack",
            "timeline",
            "footer",
            "impressum",
            "datenschutz",
            "accessibility",
        ];
        for (const key of expectedKeys) {
            expect(dict).toHaveProperty(key);
        }
    });

    it("EN dictionary has the same top-level keys as DE", async () => {
        const de = await getDictionary("de");
        const en = await getDictionary("en");
        expect(Object.keys(en).sort()).toEqual(Object.keys(de).sort());
    });

    it("falls back to DE dictionary and warns for unknown locale", async () => {
        const warnSpy = jest
            .spyOn(console, "warn")
            .mockImplementation(() => undefined);

        // Cast to Locale to simulate an invalid locale at runtime
        const dict = await getDictionary("fr" as never);
        expect(dict.hero.name).toBe("Biniam Tessema");
        expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining("fr"));
    });
});
