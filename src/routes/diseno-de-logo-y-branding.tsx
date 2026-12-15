import { createFileRoute } from "@tanstack/react-router";
import { BRAND, orderedProjects } from "@/lib/site";
import { MarketingLayout } from "@/components/marketing/MarketingLayout";
import { CtaBand, FaqList, PageHero, Prose, Section } from "@/components/marketing/Blocks";
import { ProjectGrid } from "@/components/site/Blocks";
import type { Faq } from "@/data/marketing";
import { organizationSchema, breadcrumbSchema, faqSchema, pageHead } from "@/lib/seo";

const PATH = "/diseno-de-logo-y-branding";
const CRUMBS = [
    { name: "Inicio", path: "/" },
    { name: "Servicios", path: "/servicios" },
    { name: "Diseño de logo y branding", path: PATH },
];

const FAQ_BRANDING: Faq[] = [
    {
        q: "¿Cómo crear un logo para mi empresa?",
        a: "Un buen logo empieza por entender tu negocio: a quién le vendes, qué te diferencia y qué quieres transmitir. Con eso definimos el concepto, presentamos propuestas y ajustamos hasta llegar a la versión final, con sus variantes para redes, empaques, avisos y documentos. Un logo hecho en una app gratis sirve para empezar, pero difícilmente te diferencia de tu competencia.",
    },
    {
        q: "¿Qué diferencia hay entre un logo y el branding?",
        a: "El logo es una pieza; el branding es todo el sistema de tu marca: nombre, logo, colores, tipografías, tono de comunicación, empaques y la forma en que se ve en redes y en el punto de venta. Un branding completo hace que tu marca se reconozca y se vea consistente en todas partes.",
    },
    {
        q: "¿Cuánto cuesta diseñar un logo o una marca?",
        a: "Depende de lo que necesites: no es lo mismo un logo para arrancar que un branding completo con manual de marca y empaques. Por eso cada cotización es personalizada; cuéntanos tu proyecto y te enviamos una propuesta con alcance, tiempos y precio cerrado.",
    },
    {
        q: "¿Qué entregan al final?",
        a: "Los archivos del logo en todas sus versiones (color, una tinta, negativo), en formatos editables y listos para impresión y web, la paleta de colores, las tipografías y, en el branding completo, el manual de marca con sus reglas de uso.",
    },
    {
        q: "¿También diseñan empaques, etiquetas y piezas para redes?",
        a: "Sí. Diseñamos empaques, etiquetas, material POP, brochures, presentaciones y piezas para redes sociales, siempre alineados con tu marca. También podemos hacer tu página web o tienda online con la misma identidad.",
    },
    {
        q: "¿Trabajan solo en Bogotá?",
        a: "Estamos en Bogotá y trabajamos con marcas de toda Colombia y de otros países. Las reuniones pueden ser presenciales en Bogotá o por videollamada.",
    },
];

const SERVICE_SCHEMA = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Diseño de logo y branding",
    serviceType: "Diseño de marca",
    url: `https://brayanroa.com${PATH}`,
    provider: { "@id": "https://brayanroa.com/#organization" },
    areaServed: [
        { "@type": "City", name: "Bogotá" },
        { "@type": "Country", name: "Colombia" },
    ],
    description:
        "Diseño de logo, branding e identidad de marca para empresas y emprendimientos: naming, paleta, tipografías, manual de marca, empaques y piezas para redes.",
};

export const Route = createFileRoute("/diseno-de-logo-y-branding")({
    head: () =>
        pageHead({
            title: `Diseño de logo y branding en Bogotá | Marca para tu empresa | ${BRAND}`,
            description:
                "Diseño de logo y branding para empresas y emprendimientos en Bogotá y Colombia: identidad de marca, manual, empaques y redes. Dirección de arte con experiencia en agencias.",
            path: PATH,
            schemas: [organizationSchema("es"), SERVICE_SCHEMA, faqSchema(FAQ_BRANDING), breadcrumbSchema(CRUMBS)],
        }),
    component: BrandingPage,
});

function BrandingPage() {
    const projects = orderedProjects("design").slice(0, 6);
    return (
        <MarketingLayout>
            <PageHero
                breadcrumbs={CRUMBS}
                eyebrow="Diseño de logo y branding"
                title="Diseño de logo y branding para que tu marca se vea profesional"
                lead="Creamos el logo y la identidad completa de tu empresa: concepto, colores, tipografías, manual de marca, empaques y piezas para redes. Un equipo con años de experiencia en agencias, ahora directo contigo."
                waMessage="Hola, quiero cotizar el diseño de logo / branding para mi empresa."
                bullets={[
                    "Dirección de arte con experiencia en agencias",
                    "Logo, manual de marca y empaques",
                    "Cotización personalizada según tu proyecto",
                    "Reunión en Bogotá o por videollamada",
                ]}
            />

            <Section eyebrow="Branding" title="Más que un logo: una marca que se reconoce">
                <Prose>
                    <p>
                        Muchos negocios arrancan con un logo hecho rápido en una app y después se dan cuenta de que no se
                        ve bien en el empaque, en el aviso o en redes, y que se parece al de la competencia. Un branding
                        bien hecho resuelve eso desde el principio: tu marca se ve igual de bien en todas partes y la gente
                        la recuerda.
                    </p>
                    <h3>Qué incluye</h3>
                    <ul>
                        <li><strong>Investigación y concepto</strong>: entendemos tu negocio, tu cliente y tu competencia.</li>
                        <li><strong>Naming</strong>, si todavía no tienes nombre o quieres renovarlo.</li>
                        <li><strong>Diseño de logo</strong> con sus versiones para cada uso.</li>
                        <li><strong>Paleta de colores y tipografías</strong>.</li>
                        <li><strong>Manual de marca</strong> para que todo lo que publiques sea consistente.</li>
                        <li><strong><a href="/diseno-de-empaques">Empaques, etiquetas</a> y material POP</strong>.</li>
                        <li><strong>Piezas para redes sociales</strong> y presentaciones.</li>
                        <li><strong>Dirección fotográfica</strong> para tus productos.</li>
                    </ul>
                    <h3>Quiénes lo hacen</h3>
                    <p>
                        El equipo de diseño lo lidera <a href="/equipo/andres-tovar">Andrés Tovar</a>, director de arte con
                        más de 8 años en agencias, junto con <a href="/equipo/angelica-roa">Angélica Roa</a>, diseñadora
                        especializada en identidad de marca y empaques. Si además necesitas página web o tienda online, el
                        equipo de tecnología la construye con la misma identidad.
                    </p>
                </Prose>
            </Section>

            <Section eyebrow="Portafolio" title="Marcas que hemos creado" className="border-t border-white/10">
                <ProjectGrid projects={projects} locale="es" />
                <p className="mt-10 text-sm text-mist">
                    <a href="/proyectos?d=design" className="text-white underline underline-offset-4">
                        Ver todos los proyectos de diseño
                    </a>
                </p>
            </Section>

            <Section eyebrow="Proceso" title="Cómo trabajamos tu marca" className="border-t border-white/10">
                <Prose>
                    <ol>
                        <li><strong>Conversación inicial</strong>: nos cuentas tu negocio y lo que necesitas.</li>
                        <li><strong>Propuesta</strong>: alcance, tiempos y precio cerrado.</li>
                        <li><strong>Concepto y propuestas de logo</strong>.</li>
                        <li><strong>Ajustes</strong> hasta llegar a la versión final.</li>
                        <li><strong>Entrega</strong> de archivos, manual y piezas aplicadas.</li>
                    </ol>
                </Prose>
            </Section>

            <Section eyebrow="Preguntas frecuentes" title="Preguntas sobre diseño de logo y branding" className="border-t border-white/10">
                <FaqList faqs={FAQ_BRANDING} />
            </Section>

            <CtaBand
                title="¿Lista tu marca para verse profesional?"
                text="Cuéntanos de tu negocio y qué necesitas: logo, branding completo, empaques o piezas para redes. Te enviamos una propuesta a la medida."
                waMessage="Hola, quiero cotizar el diseño de logo / branding para mi empresa."
            />
        </MarketingLayout>
    );
}
