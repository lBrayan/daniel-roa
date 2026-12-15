import { createFileRoute } from "@tanstack/react-router";
import { BRAND } from "@/lib/site";
import { MarketingLayout } from "@/components/marketing/MarketingLayout";
import { CtaBand, FaqList, PageHero, PricingGrid, ProcessList, Prose, Section } from "@/components/marketing/Blocks";
import type { Faq } from "@/data/marketing";
import { organizationSchema, breadcrumbSchema, faqSchema, pageHead } from "@/lib/seo";

const PATH = "/pagina-web-para-restaurantes";
const CRUMBS = [
    { name: "Inicio", path: "/" },
    { name: "Crear página web", path: "/crear-pagina-web" },
    { name: "Página web para restaurantes", path: PATH },
];

const FAQ_RESTAURANTE: Faq[] = [
    {
        q: "¿Qué debe tener la página web de un restaurante?",
        a: "Menú actualizado con fotos y precios, horarios, ubicación con mapa, botón para pedir o reservar por WhatsApp, enlaces a redes y a las apps de domicilios, y que cargue rápido en el celular, que es desde donde casi todos buscan dónde comer.",
    },
    {
        q: "¿Puedo recibir pedidos a domicilio sin pagar comisión a las apps?",
        a: "Sí. Tu página puede tener un menú con carrito donde el cliente arma el pedido y te llega organizado por WhatsApp, o con pago en línea. Así los clientes que ya te conocen te piden directo, sin la comisión de las apps.",
    },
    {
        q: "¿Cuánto cuesta una página web para un restaurante?",
        a: "Una página con menú, ubicación y botón de WhatsApp cuesta desde $350.000 COP. Si quieres pedidos en línea con carrito y pagos, desde $1.800.000 COP. Antes de empezar recibes una propuesta con precio cerrado.",
    },
    {
        q: "¿Puedo cambiar el menú y los precios yo mismo?",
        a: "Sí. Te dejamos un panel sencillo para actualizar platos, fotos, precios y horarios sin depender de nadie.",
    },
    {
        q: "¿Me ayudan a aparecer en Google Maps?",
        a: "Sí. Conectamos tu página con tu perfil de Google Business para que aparezcas cuando busquen restaurantes cerca, con tu menú, horarios y reseñas.",
    },
    {
        q: "¿También hacen el logo, el menú impreso y los empaques?",
        a: "Sí. El equipo de diseño hace la marca del restaurante, la carta, los empaques para domicilios y las piezas para redes.",
    },
];

const SERVICE_SCHEMA = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Página web para restaurantes",
    serviceType: "Diseño y desarrollo web para restaurantes",
    url: `https://brayanroa.com${PATH}`,
    provider: { "@id": "https://brayanroa.com/#organization" },
    areaServed: [
        { "@type": "City", name: "Bogotá" },
        { "@type": "Country", name: "Colombia" },
    ],
    description:
        "Páginas web para restaurantes, cafés y dark kitchens: menú digital, pedidos por WhatsApp sin comisión, reservas y Google Maps.",
    offers: { "@type": "Offer", name: "Página web para restaurante", price: "350000", priceCurrency: "COP" },
};

export const Route = createFileRoute("/pagina-web-para-restaurantes")({
    head: () =>
        pageHead({
            title: `Página web para restaurantes | Menú digital y pedidos por WhatsApp | ${BRAND}`,
            description:
                "Página web para tu restaurante con menú digital, pedidos por WhatsApp sin comisión, reservas y Google Maps. Para restaurantes, cafés y dark kitchens en Colombia. Desde $350.000.",
            path: PATH,
            schemas: [organizationSchema("es"), SERVICE_SCHEMA, faqSchema(FAQ_RESTAURANTE), breadcrumbSchema(CRUMBS)],
        }),
    component: RestaurantePage,
});

function RestaurantePage() {
    return (
        <MarketingLayout>
            <PageHero
                breadcrumbs={CRUMBS}
                eyebrow="Página web para restaurantes"
                title="Página web para tu restaurante: menú, pedidos y reservas en un solo lugar"
                lead="Tus clientes ven el menú con fotos y precios, piden directo por WhatsApp sin pagar comisión a las apps, y te encuentran en Google Maps. Para restaurantes, cafés, panaderías y dark kitchens."
                waMessage="Hola, tengo un restaurante y quiero una página web."
                bullets={[
                    "Menú digital con fotos y precios",
                    "Pedidos por WhatsApp sin comisión",
                    "Google Maps y reseñas",
                    "Desde $350.000 COP",
                ]}
            />

            <Section eyebrow="Para restaurantes" title="Deja de depender solo de las apps de domicilios">
                <Prose>
                    <p>
                        Las apps de domicilios cobran una comisión alta por cada pedido, incluso de clientes que ya te
                        conocen. Con tu propia página web, esos clientes te piden directo: ven el menú, arman el pedido y
                        te llega organizado por WhatsApp, o pagan en línea.
                    </p>
                    <h3>Qué incluye</h3>
                    <ul>
                        <li><strong>Menú digital</strong> con categorías, fotos, precios y adiciones.</li>
                        <li><strong>Pedidos por WhatsApp</strong> o con carrito y pago en línea.</li>
                        <li><strong>Reservas</strong> por formulario o WhatsApp.</li>
                        <li><strong>Código QR</strong> para el menú en las mesas.</li>
                        <li><strong>Google Maps y Google Business</strong> conectados.</li>
                        <li><strong>Panel</strong> para cambiar platos y precios tú mismo.</li>
                    </ul>
                    <h3>Experiencia en gastronomía</h3>
                    <p>
                        Construimos <a href="/proyectos/iqoop">iQoop</a>, una plataforma con tienda en línea y pedidos por
                        WhatsApp para negocios locales, y el equipo de diseño ha creado la marca de restaurantes como{" "}
                        <a href="/proyectos/pan-y-fuego">Pan &amp; Fuego</a>. También diseñamos la carta, los{" "}
                        <a href="/diseno-de-empaques">empaques para domicilios</a> y la{" "}
                        <a href="/diseno-de-logo-y-branding">marca de tu restaurante</a>.
                    </p>
                    <p>
                        ¿Tienes otro tipo de negocio? Mira cómo <a href="/crear-pagina-web">crear la página web de tu
                        negocio</a> o el servicio de <a href="/desarrollo-web-bogota">diseño web en Bogotá</a>.
                    </p>
                </Prose>
            </Section>

            <Section id="precios" eyebrow="Precios" title="Planes de página web para restaurantes" className="border-t border-white/10">
                <PricingGrid ids={["landing", "tienda"]} />
            </Section>

            <Section eyebrow="Proceso" title="Así trabajamos" className="border-t border-white/10">
                <ProcessList />
            </Section>

            <Section eyebrow="Preguntas frecuentes" title="Preguntas sobre páginas web para restaurantes" className="border-t border-white/10">
                <FaqList faqs={FAQ_RESTAURANTE} />
            </Section>

            <CtaBand
                title="¿Listo para recibir pedidos directo?"
                text="Cuéntanos de tu restaurante y cómo recibes los pedidos hoy. Te enviamos una propuesta con precio y fecha de entrega."
                waMessage="Hola, tengo un restaurante y quiero una página web."
            />
        </MarketingLayout>
    );
}
