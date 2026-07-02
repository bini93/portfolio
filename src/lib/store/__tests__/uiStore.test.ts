import { createUiStore } from "@/lib/store/uiStore";

describe("uiStore", () => {
  it("has the correct initial state", () => {
    const store = createUiStore();
    const state = store.getState();

    expect(state.activeSection).toBe("hero");
    expect(state.isMobileMenuOpen).toBe(false);
  });

  it("setActiveSection updates activeSection", () => {
    const store = createUiStore();
    store.getState().setActiveSection("about");

    expect(store.getState().activeSection).toBe("about");
  });

  it("setActiveSection accepts any section id", () => {
    const store = createUiStore();
    const sections = ["hero", "about", "tech-stack", "werdegang", "contact"];

    for (const section of sections) {
      store.getState().setActiveSection(section);
      expect(store.getState().activeSection).toBe(section);
    }
  });

  it("setMobileMenuOpen sets isMobileMenuOpen to true", () => {
    const store = createUiStore();
    store.getState().setMobileMenuOpen(true);

    expect(store.getState().isMobileMenuOpen).toBe(true);
  });

  it("setMobileMenuOpen sets isMobileMenuOpen to false", () => {
    const store = createUiStore();
    store.getState().setMobileMenuOpen(true);
    store.getState().setMobileMenuOpen(false);

    expect(store.getState().isMobileMenuOpen).toBe(false);
  });

  it("multiple store instances are independent", () => {
    const storeA = createUiStore();
    const storeB = createUiStore();

    storeA.getState().setActiveSection("about");
    storeB.getState().setActiveSection("werdegang");

    expect(storeA.getState().activeSection).toBe("about");
    expect(storeB.getState().activeSection).toBe("werdegang");
  });

  it("accepts custom initial state", () => {
    const store = createUiStore({
      activeSection: "tech-stack",
      isMobileMenuOpen: true,
    });
    const state = store.getState();

    expect(state.activeSection).toBe("tech-stack");
    expect(state.isMobileMenuOpen).toBe(true);
  });
});
