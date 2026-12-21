import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/pages/HomePage";
import { organizationSchema, pageHead, websiteSchema } from "@/lib/seo";
import { BRAND, PATHS } from "@/lib/site";

export const Route = createFileRoute("/en/")({
    head: () =>
        pageHead({
            title: `${BRAND} | Web design, branding & software in Colombia`,
            description:
                "Web design, branding and custom software from Colombia: websites, online stores, apps and AI chatbots, with design and development in one team.",
            path: PATHS.home.en,
            locale: "en",
            alternates: { es: PATHS.home.es, en: PATHS.home.en },
            schemas: [organizationSchema("en"), websiteSchema()],
        }),
    component: () => <HomePage locale="en" />,
});
