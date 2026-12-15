import { createFileRoute } from "@tanstack/react-router";
import { BRAND, orderedProjects } from "@/lib/site";
import { MarketingLayout } from "@/components/marketing/MarketingLayout";
import { CtaBand, FaqList, PageHero, Prose, Section } from "@/components/marketing/Blocks";
import { ProjectGrid } from "@/components/site/Blocks";
import type { Faq } from "@/data/marketing";
import { organizationSchema, breadcrumbSchema, faqSchema, pageHead } from "@/lib/seo";

const PATH = "/diseno-de-empaques";
const CRUMBS = [
    { name: "Inicio", path: "/" },
    { name: "Diseño de logo y branding", path: "/diseno-de-logo-y-branding" },
    { name: "Diseño de empaques", path: PATH },
];

const FAQ_EMPAQUES: Faq[] = [
    {
        q: "¿Qué incluye el diseño de un empaque?",
        a: "Concepto visual, diseño de la caja, bolsa, etiqueta o envase, adaptación a las medidas y el troquel del proveedor, textos obligatorios (registro, tabla nutricional, código de barras si aplica) y artes finales listos para imprenta.",
    },
    {
        q: "¿Diseñan empaques para productos de comida, bebidas y cosméticos?",
        a: "Sí. Hemos diseñado empaques y etiquetas para destilados, cerveza, helados, panadería, alimentos y productos de consumo. Cada categoría tiene sus reglas y las tenemos en cuenta desde el diseño.",
    },
    {
        q: "¿Cuánto cuesta diseñar un empaque?",
        a: "Depende de cuántas referencias, presentaciones y piezas necesites, y de si ya tienes marca o hay que crearla. Por eso la cotización es personalizada: cuéntanos tu producto y te enviamos una propuesta con alcance, tiempos y precio cerrado.",
    },
    {
        q: "¿Me ayudan con la imprenta?",
        a: "Te entregamos los artes finales en el formato que pida tu proveedor y te acompañamos en la revisión de pruebas de color, para que el empaque impreso salga como se diseñó.",
    },
    {
        q: "¿También hacen el logo y la marca?",
        a: "Sí. Si tu producto todavía no tiene marca, hacemos el branding completo y el empaque en el mismo proyecto, para que todo quede coherente.",
    },
];

const SERVICE_SCHEMA = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Diseño de empaques y etiquetas",
    serviceType: "Diseño de empaques",
    url: `https://brayanroa.com${PATH}`,
    provider: { "@id": "https://brayanroa.com/#organization" },
    areaServed: [
        { "@type": "City", name: "Bogotá" },
        { "@type": "Country", name: "Colombia" },
    ],
    description:
        "Diseño de empaques, etiquetas y packaging para productos de consumo: concepto, artes finales para imprenta y adaptación a troqueles.",
};

export const Route = createFileRoute("/diseno-de-empaques")({
    head: () =>
        pageHead({
            title: `Diseño de empaques y etiquetas en Colombia | Packaging | ${BRAND}`,
            description:
                "Diseño de empaques, etiquetas y packaging para alimentos, bebidas y productos de consumo. Artes finales listos para imprenta. Dirección de arte con experiencia en agencias.",
            path: PATH,
            schemas: [organizationSchema("es"), SERVICE_SCHEMA, faqSchema(FAQ_EMPAQUES), breadcrumbSchema(CRUMBS)],
        }),
    component: EmpaquesPage,
});

function EmpaquesPage() {
    const projects = orderedProjects("design").slice(0, 6);
    return (
        <MarketingLayout>
            <PageHero
                breadcrumbs={CRUMBS}
                eyebrow="Diseño de empaques"
                title="Diseño de empaques que hacen que tu producto se venda solo"
                lead="El empaque es lo primero que ve tu cliente en el estante o en la foto. Diseñamos cajas, bolsas, etiquetas y envases que destacan tu producto y quedan listos para imprenta."
                waMessage="Hola, quiero cotizar el diseño de empaque / etiqueta para mi producto."
                bullets={[
                    "Empaques, etiquetas y envases",
                    "Artes finales listos para imprenta",
                    "Experiencia en alimentos, bebidas y consumo",
                    "Cotización personalizada",
                ]}
            />

            <Section eyebrow="Packaging" title="Un empaque bien diseñado vende más">
                <Prose>
                    <p>
                        En un estante con diez productos parecidos, el cliente decide en segundos. Un empaque bien
                        pensado comunica qué es tu producto, para quién es y por qué elegirlo, y además se ve bien en
                        las fotos de redes y de tu tienda online.
                    </p>
                    <h3>Qué diseñamos</h3>
                    <ul>
                        <li><strong>Cajas y plegadizas</strong> adaptadas al troquel de tu proveedor.</li>
                        <li><strong>Etiquetas</strong> para botellas, frascos, latas y envases.</li>
                        <li><strong>Bolsas y empaques flexibles</strong>.</li>
                        <li><strong>Empaques para domicilios</strong>: cajas, stickers y sellos para restaurantes y dark kitchens.</li>
                        <li><strong>Material POP</strong> para el punto de venta.</li>
                        <li><strong>Mockups y fotos</strong> del empaque para redes y tienda online.</li>
                    </ul>
                    <p>
                        Lo hace el equipo de diseño liderado por <a href="/equipo/andres-tovar">Andrés Tovar</a>, director
                        de arte, con <a href="/equipo/angelica-roa">Angélica Roa</a>, especializada en identidad de marca y
                        empaques. Si tu producto también necesita marca, mira el servicio de{" "}
                        <a href="/diseno-de-logo-y-branding">diseño de logo y branding</a>.
                    </p>
                </Prose>
            </Section>

            <Section eyebrow="Portafolio" title="Empaques y marcas que hemos diseñado" className="border-t border-white/10">
                <ProjectGrid projects={projects} locale="es" />
                <p className="mt-10 text-sm text-mist">
                    <a href="/proyectos?d=design" className="text-white underline underline-offset-4">
                        Ver todos los proyectos de diseño
                    </a>
                </p>
            </Section>

            <Section eyebrow="Preguntas frecuentes" title="Preguntas sobre diseño de empaques" className="border-t border-white/10">
                <FaqList faqs={FAQ_EMPAQUES} />
            </Section>

            <CtaBand
                title="¿Tienes un producto que necesita empaque?"
                text="Cuéntanos qué vendes, en qué presentaciones y con qué proveedor imprimes. Te enviamos una propuesta a la medida."
                waMessage="Hola, quiero cotizar el diseño de empaque / etiqueta para mi producto."
            />
        </MarketingLayout>
    );
}
