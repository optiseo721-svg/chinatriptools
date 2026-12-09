import type { Metadata } from "next";
import Image from "next/image";
import { ContentSection, FAQSection } from "@/components/ArticleBlocks";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TrackedExternalLink } from "@/components/TrackedExternalLink";
import { TrackedLink } from "@/components/TrackedLink";

const path = "/es/tarjeta-de-llegada-a-china/";
const title = "Tarjeta de llegada a China: cómo rellenarla";
const description = "Rellena gratis el formulario de entrada a China en el portal oficial. Consulta qué datos preparar, quién está exento y cómo completarlo al llegar.";
const reviewedAt = "2026-12-07";
const officialForm = "https://s.nia.gov.cn/ArrivalCardFillingPC/";
const instructions = "https://es.nia.gov.cn/n32407/n32456/c191584/content.html";
const exemptions = "https://s.nia.gov.cn/zwfwpt/foreignBus/arrival-card/apply";
const screenshot = "/images/articles/viajar-a-china-desde-mexico/arrival-card-instructions.png";
const cover = "/images/articles/tarjeta-de-llegada-a-china/arrivals-cover.png";
const coverAlt = "Viajera con maleta rumbo al control de inmigración en una terminal de llegadas";
const linkStyle = "font-bold text-blue-700 underline underline-offset-2";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Equipo editorial de China Trip Tools" }],
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    type: "article",
    locale: "es_ES",
    siteName: "China Trip Tools",
    images: [{ url: cover, width: 1672, height: 941, alt: coverAlt }]
  },
  twitter: { card: "summary_large_image", title, description, images: [cover] }
};

const fields = [
  ["Nombre y apellidos", "Cópialos tal como aparecen en el documento con el que vas a entrar."],
  ["Datos personales", "Revisa nacionalidad, fecha de nacimiento y sexo si se solicitan."],
  ["Documento de viaje", "Ten a mano la página de datos del pasaporte para la captura que indica el portal. Revisa el número y la fecha de caducidad."],
  ["Datos de llegada", "Consulta tu billete para identificar la fecha, el punto de entrada y, si se pide, el número del vuelo, tren o barco con el que entras en China continental."],
  ["Motivo y documento de entrada", "Indica el motivo real del viaje y usa los datos de tu visado o permiso si el formulario los solicita para tu caso."],
  ["Dirección en China", "Ten preparada la dirección completa de tu alojamiento previsto. Si te hospedas en un hotel, guárdala junto con el nombre de la reserva."],
  ["Teléfono y viaje posterior", "Ten a mano tu número de contacto y el billete de salida o conexión por si el formulario los solicita."]
] as const;

const faqs = [
  { question: "¿Cuánto cuesta la tarjeta de llegada a China?", answer: "El formulario oficial de la Administración Nacional de Inmigración de China es gratuito." },
  { question: "¿Puedo rellenarla al aterrizar?", answer: "Sí. En el control fronterizo puedes escanear el código QR oficial, utilizar un equipo del puerto de entrada o pedir la tarjeta en papel." },
  { question: "¿La tarjeta de llegada sirve como visado?", answer: "La tarjeta declara tus datos al control fronterizo. Los requisitos de visado o tránsito se comprueban por separado." }
];

export default function ArrivalCardPage() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    mainEntityOfPage: new URL(path, "https://chinatriptools.com").href,
    image: new URL(cover, "https://chinatriptools.com").href,
    inLanguage: "es",
    dateModified: reviewedAt,
    author: { "@type": "Organization", name: "China Trip Tools" }
  };

  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="content-wrap py-10">
        <article className="max-w-3xl">
          <header className="pb-8">
            <h1 className="text-3xl font-black leading-tight text-slate-950 sm:text-5xl">{title}</h1>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              La tarjeta de llegada a China es la declaración de entrada que presentan los viajeros extranjeros salvo que estén exentos. Puedes completar gratis el formulario de entrada a China antes del viaje o al llegar al control fronterizo.
            </p>
            <TrackedExternalLink href={officialForm} className="button-primary mt-5" eventLabel="arrival_card:official_form">
              Abrir el formulario oficial
            </TrackedExternalLink>
            <p className="mt-4 text-sm text-slate-600">
              Equipo editorial de China Trip Tools · <time dateTime={reviewedAt}>Revisado el 7 de diciembre de 2026</time>
            </p>
            <Image src={cover} alt={coverAlt} width={1672} height={941} priority className="mt-6 h-auto w-full rounded-xl" />
          </header>

          <ContentSection title="Quién debe rellenarla y quién está exento">
            <p>Si vas a entrar en China continental con un pasaporte extranjero, comprueba las exenciones específicas de la tarjeta aunque tu viaje esté exento de visado.</p>
            <p className="mt-3">El portal oficial de la NIA enumera estos casos de exención:</p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Titulares de una tarjeta china de residencia permanente para extranjeros vigente.</li>
              <li>Titulares de un permiso vigente de viaje a China continental para residentes no chinos de Hong Kong o Macao.</li>
              <li>Viajeros en tránsito directo de hasta 24 horas que permanecen en la zona restringida del puerto.</li>
              <li>Integrantes de un grupo turístico con visado de grupo o exención de visado de grupo.</li>
              <li>Personal extranjero de tripulaciones y otros medios de transporte internacional.</li>
              <li>Pasajeros que entran y salen en el mismo crucero.</li>
              <li>Personas que reúnen los requisitos del servicio protocolario de presentación colectiva de documentos.</li>
              <li>Viajeros que entran por un carril rápido de control fronterizo.</li>
            </ul>
            <p className="mt-4">
              Si tu tránsito de hasta 24 o 240 horas implica salir de la zona restringida del puerto, el portal permite declarar tus datos. Para solicitar la salida, sigue las indicaciones del control fronterizo.
            </p>
          </ContentSection>

          <ContentSection title="Cómo rellenar el formulario en línea">
            <ol className="list-decimal space-y-2 pl-6">
              <li>Abre el portal oficial y lee las instrucciones. En la pantalla de la captura, «I AGREE» abre el formulario.</li>
              <li>Sigue las indicaciones para capturar la página de datos de tu documento de viaje y completa los campos que correspondan a tu caso.</li>
              <li>Revisa los datos con tu pasaporte y billete antes de enviarlos. Conserva la confirmación que muestre el portal para tenerla disponible en el control.</li>
            </ol>
            <figure className="mt-5 overflow-hidden rounded-lg border border-slate-200">
              <Image src={screenshot} alt="Pantalla inicial de la NIA con las instrucciones y el botón I AGREE" width={2532} height={1512} className="h-auto w-full" />
              <figcaption className="px-4 py-3 text-sm leading-6 text-slate-600">Pantalla inicial del portal oficial de la NIA.</figcaption>
            </figure>
          </ContentSection>

          <ContentSection title="Qué datos preparar">
            <p>Usa esta lista para reunir tus datos antes de abrir el portal. Sigue los campos y las indicaciones que aparezcan para tu itinerario.</p>
            <dl className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200">
              {fields.map(([label, advice]) => (
                <div key={label} className="px-4 py-3">
                  <dt className="font-bold text-slate-950">{label}</dt>
                  <dd>{advice}</dd>
                </div>
              ))}
            </dl>
          </ContentSection>

          <ContentSection title="Cómo rellenarla al llegar a China">
            <p>En la zona de control fronterizo, busca las indicaciones de la tarjeta de llegada. Puedes escanear el QR oficial con tu teléfono, usar un dispositivo del puerto o pedir al personal una tarjeta en papel. Ten a mano tu pasaporte, el billete y la dirección del alojamiento antes de llegar al mostrador.</p>
          </ContentSection>

          <FAQSection items={faqs} />

          <ContentSection title="Fuentes oficiales y guías relacionadas">
            <ul className="list-disc space-y-2 pl-6">
              <li><TrackedExternalLink href={instructions} className={linkStyle} eventLabel="arrival_card:spanish_instructions">NIA en español · Formulario gratuito y opciones al llegar</TrackedExternalLink></li>
              <li><TrackedExternalLink href={exemptions} className={linkStyle} eventLabel="arrival_card:exemptions">Portal de la NIA · Exenciones e instrucciones de captura (en chino)</TrackedExternalLink></li>
              <li><TrackedLink href="/es/viajar-a-china-desde-mexico/" className={linkStyle} eventLabel="arrival_card:mexico">Viajar a China desde México · Visado y lista de documentos</TrackedLink></li>
              <li><TrackedLink href="/es/checker/" className={linkStyle} eventLabel="arrival_card:travel_checker">Preparar un plan para tu primer día en China</TrackedLink></li>
            </ul>
          </ContentSection>
        </article>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
    </div>
  );
}
