import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/pages/HomePage";
import { organizationSchema, pageHead, websiteSchema } from "@/lib/seo";
import { BRAND, PATHS } from "@/lib/site";

export const Route = createFileRoute("/")({
    head: () =>
        pageHead({
            title: `${BRAND} | Diseño web, marca y software en Bogotá`,
            description:
                "Diseño web, branding y software a la medida en Bogotá: páginas web, tiendas online, apps y chatbots con IA, con diseño y desarrollo en un solo equipo.",
            path: PATHS.home.es,
            locale: "es",
            alternates: { es: PATHS.home.es, en: PATHS.home.en },
            schemas: [organizationSchema("es"), websiteSchema()],
        }),
    component: () => <HomePage locale="es" />,
});
