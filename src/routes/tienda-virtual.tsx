import { createFileRoute } from "@tanstack/react-router";
import { BRAND } from "@/lib/site";
import { MarketingLayout } from "@/components/marketing/MarketingLayout";
import { CtaBand, FaqList, PageHero, PricingGrid, ProcessList, Prose, Section } from "@/components/marketing/Blocks";
import type { Faq } from "@/data/marketing";
import { organizationSchema, breadcrumbSchema, faqSchema, pageHead } from "@/lib/seo";

const PATH = "/tienda-virtual";
const CRUMBS = [
    { name: "Inicio", path: "/" },
    { name: "Servicios", path: "/servicios" },
    { name: "Tienda virtual", path: PATH },
];

const FAQ_TIENDA: Faq[] = [
    {
        q: "¿Cuánto cuesta crear una tienda virtual en Colombia?",
        a: "Una tienda virtual profesional con catálogo, carrito y pagos en línea cuesta desde $1.800.000 COP. El precio final depende de la cantidad de productos, las integraciones (pagos, envíos, inventario) y el diseño. Antes de empezar recibes una propuesta con precio cerrado.",
    },
    {
        q: "¿Qué medios de pago puedo recibir?",
        a: "PSE, tarjetas débito y crédito, Nequi, Daviplata y pago contra entrega, a través de pasarelas como Wompi, Mercado Pago o ePayco. También puedes recibir los pedidos por WhatsApp y coordinar el pago con el cliente.",
    },
    {
        q: "¿Shopify, WooCommerce o tienda a la medida?",
        a: "Depende de tu negocio. Shopify es rápido de montar y fácil de administrar; WooCommerce funciona bien si ya tienes WordPress; una tienda a la medida tiene sentido cuando necesitas procesos propios, integraciones con tu inventario o funciones que las plataformas no traen. Te recomendamos la opción que mejor se ajuste a lo que vendes y a tu presupuesto.",
    },
    {
        q: "¿Puedo administrar la tienda yo mismo?",
        a: "Sí. Te entregamos la tienda con capacitación para que subas productos, cambies precios, revises pedidos y manejes inventario sin depender de nadie.",
    },
    {
        q: "¿Cuánto se demora?",
        a: "Una tienda virtual estándar queda lista en 2 a 3 semanas. Si tiene muchas integraciones o desarrollo a la medida, te damos la fecha exacta en la propuesta.",
    },
    {
        q: "¿Mi tienda puede aparecer en Google?",
        a: "Sí. La configuramos con SEO, datos estructurados de producto y conexión con Google Merchant Center para que tus productos puedan aparecer en Google Shopping.",
    },
];

const SERVICE_SCHEMA = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Creación de tienda virtual",
    serviceType: "Desarrollo de tiendas online",
    url: `https://brayanroa.com${PATH}`,
    provider: { "@id": "https://brayanroa.com/#organization" },
    areaServed: [
        { "@type": "City", name: "Bogotá" },
        { "@type": "Country", name: "Colombia" },
    ],
    description:
        "Creación de tiendas virtuales en Colombia con Shopify, WooCommerce o a la medida: catálogo, carrito, pagos con PSE, tarjetas y Nequi, envíos y pedidos por WhatsApp.",
    offers: { "@type": "Offer", name: "Tienda virtual", price: "1800000", priceCurrency: "COP" },
};

export const Route = createFileRoute("/tienda-virtual")({
    head: () =>
        pageHead({
            title: `Tienda virtual en Colombia | Crea tu tienda online | ${BRAND}`,
            description:
                "Creamos tu tienda virtual en Colombia: catálogo, carrito, pagos con PSE, tarjetas y Nequi, envíos y pedidos por WhatsApp. Shopify, WooCommerce o a la medida. Desde $1.800.000.",
            path: PATH,
            schemas: [organizationSchema("es"), SERVICE_SCHEMA, faqSchema(FAQ_TIENDA), breadcrumbSchema(CRUMBS)],
        }),
    component: TiendaPage,
});

function TiendaPage() {
    return (
        <MarketingLayout>
            <PageHero
                breadcrumbs={CRUMBS}
                eyebrow="Tienda virtual"
                title="Tu tienda virtual lista para vender en toda Colombia"
                lead="Creamos tu tienda online con catálogo, carrito y pagos con PSE, tarjetas y Nequi. Tus clientes compran a cualquier hora y tú recibes los pedidos organizados, también por WhatsApp."
                waMessage="Hola, quiero cotizar una tienda virtual para mi negocio."
                bullets={[
                    "Pagos con PSE, tarjetas, Nequi y contra entrega",
                    "Shopify, WooCommerce o a la medida",
                    "Lista en 2 a 3 semanas",
                    "Desde $1.800.000 COP",
                ]}
            />

            <Section eyebrow="Vende en línea" title="Una tienda virtual que trabaja por ti">
                <Prose>
                    <p>
                        Vender solo por redes sociales y WhatsApp funciona hasta cierto punto: los clientes preguntan
                        precios, piden fotos, se pierden pedidos y todo depende de que alguien conteste. Con una tienda
                        virtual tus clientes ven el catálogo completo, eligen, pagan y tú solo despachas.
                    </p>
                    <h3>Qué incluye</h3>
                    <ul>
                        <li><strong>Catálogo</strong> con categorías, variantes (tallas, colores) e inventario.</li>
                        <li><strong>Carrito y pagos en línea</strong> con Wompi, Mercado Pago o ePayco.</li>
                        <li><strong>Pedidos por WhatsApp</strong> y notificaciones por correo.</li>
                        <li><strong>Envíos</strong>: tarifas por ciudad, domicilio local o recogida en tienda.</li>
                        <li><strong>Cupones y descuentos</strong>.</li>
                        <li><strong>SEO y Google Shopping</strong> para que tus productos aparezcan en Google.</li>
                        <li><strong>Capacitación</strong> para administrar tu tienda.</li>
                    </ul>
                    <h3>Experiencia real en comercio electrónico</h3>
                    <p>
                        Construimos <a href="/proyectos/iqoop">iQoop</a>, un marketplace con tienda en línea y punto de
                        venta para negocios de barrio, y la tienda Shopify de <a href="/proyectos/colo-coffee">Colo
                        Coffee</a>. Esa experiencia la ponemos en tu tienda: rápida, fácil de usar desde el celular y
                        pensada para vender.
                    </p>
                    <p>
                        ¿Necesitas también la marca? El <a href="/diseno-de-logo-y-branding">equipo de diseño</a> crea tu
                        logo, empaques y fotos de producto.
                    </p>
                </Prose>
            </Section>

            <Section id="precios" eyebrow="Precio" title="Precio de una tienda virtual" className="border-t border-white/10">
                <PricingGrid ids={["tienda"]} />
            </Section>

            <Section eyebrow="Proceso" title="Así trabajamos" className="border-t border-white/10">
                <ProcessList />
            </Section>

            <Section eyebrow="Preguntas frecuentes" title="Preguntas sobre tiendas virtuales" className="border-t border-white/10">
                <FaqList faqs={FAQ_TIENDA} />
            </Section>

            <CtaBand
                title="¿Listo para vender en línea?"
                text="Cuéntanos qué vendes y cuántos productos tienes. Te enviamos una propuesta con precio y fecha de entrega."
                waMessage="Hola, quiero cotizar una tienda virtual para mi negocio."
            />
        </MarketingLayout>
    );
}
