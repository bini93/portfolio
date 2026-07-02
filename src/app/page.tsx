import { redirect } from "next/navigation";

// Middleware handles locale detection, but this is a safety fallback.
export default function RootPage() {
  redirect("/de");
}
