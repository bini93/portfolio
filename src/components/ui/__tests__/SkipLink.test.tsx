import { render, screen } from "@testing-library/react";
import { SkipLink } from "@/components/ui/SkipLink";

describe("SkipLink", () => {
  it("renders an anchor tag linking to #main-content", () => {
    render(<SkipLink label="Zum Hauptinhalt springen" />);
    const link = screen.getByRole("link");

    expect(link).toHaveAttribute("href", "#main-content");
  });

  it("renders with the provided label text", () => {
    render(<SkipLink label="Skip to main content" />);

    expect(screen.getByText("Skip to main content")).toBeInTheDocument();
  });

  it("has the skip-link CSS class for focus-visibility", () => {
    render(<SkipLink label="Test" />);
    const link = screen.getByRole("link");

    expect(link).toHaveClass("skip-link");
  });
});
