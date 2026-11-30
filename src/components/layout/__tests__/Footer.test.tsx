import { render, screen } from "@testing-library/react";
import { Footer } from "@/components/layout/Footer";
import type { FooterDict } from "@/types/dictionary";

jest.mock("next/link", () => {
  const Link = ({
    href,
    children,
    className,
  }: {
    href: string;
    children: React.ReactNode;
    className?: string;
  }) => (
    <a href={href} className={className}>
      {children}
    </a>
  );
  Link.displayName = "Link";
  return Link;
});

const footerDict: FooterDict = {
  tagline: "Gebaut mit Next.js, TypeScript & Tailwind CSS.",
  copyright: "Endashaw Biniam Tessema",
  legalNav: "Rechtliche Links",
  links: { impressum: "Impressum", datenschutz: "Datenschutz" },
  social: { github: "GitHub Profil", linkedin: "LinkedIn Profil", email: "E-Mail" },
};

describe("Footer", () => {
  beforeEach(() => {
    render(<Footer footerDict={footerDict} locale="de" />);
  });

  it("renders a footer landmark", () => {
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("renders the Impressum legal link", () => {
    const link = screen.getByRole("link", { name: "Impressum" });
    expect(link).toHaveAttribute("href", "/de/impressum");
  });

  it("renders the Datenschutz legal link", () => {
    const link = screen.getByRole("link", { name: "Datenschutz" });
    expect(link).toHaveAttribute("href", "/de/datenschutz");
  });

  it("renders the copyright notice with name", () => {
    expect(screen.getByText(/Endashaw Biniam Tessema/)).toBeInTheDocument();
  });

  it("renders the tagline", () => {
    expect(
      screen.getByText(/Gebaut mit Next\.js, TypeScript & Tailwind CSS\./)
    ).toBeInTheDocument();
  });

  it("does not render social media links in footer", () => {
    expect(screen.queryByRole("link", { name: /github/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /linkedin/i })).not.toBeInTheDocument();
  });
});
