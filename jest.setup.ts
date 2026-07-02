import "@testing-library/jest-dom";

// Suppress console.warn and console.error in tests unless explicitly tested.
// This keeps test output clean. Individual tests can spy on them as needed.
beforeEach(() => {
  jest.spyOn(console, "warn").mockImplementation(() => undefined);
  jest.spyOn(console, "error").mockImplementation(() => undefined);
});

afterEach(() => {
  jest.restoreAllMocks();
});
