import "./globals.css";

// Root layout is intentionally minimal.
// The [locale] layout provides <html> and <body> with the dynamic lang attribute.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
