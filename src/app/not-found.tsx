import { redirect } from "next/navigation";

// Root-level 404: redirect to the default locale's not-found page.
export default function RootNotFound() {
  redirect("/de");
}
