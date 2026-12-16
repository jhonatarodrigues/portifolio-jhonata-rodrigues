import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "../components/portfolio";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Jhonata Rodrigues — Build da Vida Real" },
    { name: "description", content: "Desenvolvimento mobile e full-stack. React Native, TypeScript e liderança técnica do primeiro commit à publicação." },
    { property: "og:title", content: "Jhonata Rodrigues — Build da Vida Real" },
    { property: "og:description", content: "Eu construo apps. E sobrevivo ao dia do deploy." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Portfolio,
});
