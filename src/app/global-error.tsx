"use client";

// global-error.tsx catches errors thrown inside the root layout.
// It must include <html> and <body> because it replaces the entire page.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="de">
      <body
        style={{
          background: "#0B0F19",
          color: "#F3F4F6",
          fontFamily: "system-ui, sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          margin: 0,
          padding: "2rem",
          textAlign: "center",
        }}
      >
        <main>
          <p
            style={{ color: "#3B82F6", fontFamily: "monospace", marginBottom: "1rem" }}
          >
            500
          </p>
          <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1rem" }}>
            Ein unerwarteter Fehler ist aufgetreten
          </h1>
          <p style={{ color: "#9CA3AF", marginBottom: "2rem" }}>
            Something went wrong. / Ein Fehler ist aufgetreten.
            {error.digest && (
              <span style={{ display: "block", fontSize: "0.75rem", marginTop: "0.5rem" }}>
                Error ID: {error.digest}
              </span>
            )}
          </p>
          <button
            onClick={reset}
            style={{
              padding: "0.75rem 2rem",
              background: "#3B82F6",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: 600,
            }}
          >
            Erneut versuchen / Try again
          </button>
        </main>
      </body>
    </html>
  );
}
