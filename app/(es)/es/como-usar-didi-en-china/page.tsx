import type { Metadata } from "next";
import Image from "next/image";
import { ArticleHero, Checklist, ContentSection, FAQSection } from "@/components/ArticleBlocks";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TrackedLink } from "@/components/TrackedLink";

export const metadata: Metadata = {
  title: "Cómo usar DiDi en China: pedir un coche y preparar un plan B",
  description: "Aprende a preparar DiDi para viajar por China: registro, recogida, destino, pago y comprobación de la matrícula. Incluye alternativas si falla la app.",
  authors: [{ name: "Equipo editorial de China Trip Tools" }],
  alternates: { canonical: "/es/como-usar-didi-en-china/" },
  openGraph: {
    title: "Cómo usar DiDi en China: pedir un coche y preparar un plan B",
    description: "Aprende a preparar DiDi para viajar por China: registro, recogida, destino, pago y comprobación de la matrícula. Incluye alternativas si falla la app.",
    url: "https://chinatriptools.com/es/como-usar-didi-en-china/",
    siteName: "China Trip Tools",
    locale: "es_ES",
    type: "article"
  },
  twitter: {
    card: "summary",
    title: "Cómo usar DiDi en China: pedir un coche y preparar un plan B",
    description: "Aprende a preparar DiDi para viajar por China: registro, recogida, destino, pago y comprobación de la matrícula. Incluye alternativas si falla la app."
  }
};

const faqs = [
  { question: "¿Puedo registrarme con un número extranjero?", answer: "Puedes intentarlo, pero la recepción del código y las opciones disponibles dependen del número, la red y la versión de la aplicación. Comprueba el acceso antes de necesitar un coche." },
  { question: "¿Se puede pagar con una tarjeta internacional?", answer: "Intenta vincularla en el método de pago que vayas a usar y haz la comprobación antes del viaje. La aceptación y la verificación dependen del emisor y del producto; lleva una alternativa." },
  { question: "¿Cómo reconozco el coche correcto?", answer: "Compara la matrícula que muestra la aplicación con la del vehículo antes de subir. Comprueba también los datos del conductor y el punto de recogida." },
  { question: "¿Qué hago si no funciona DiDi?", answer: "Prueba otra conexión o el acceso desde WeChat o Alipay si lo tienes configurado. Si no puedes completar el pedido, pide ayuda al hotel o usa una parada oficial de taxis. Ten a mano el destino escrito en chino." }
];

export default function DidiGuidePage() {
  return <div className="page-shell"><SiteHeader /><main>
    <ArticleHero eyebrow="Transporte / Primeros días" title="Cómo usar DiDi en China: guía para viajeros extranjeros" description="Prepara el acceso y el pago antes de salir; al pedir el coche, confirma destino, recogida y matrícula." ctaLabel="Crear mi plan de llegada" ctaEventLabel="didi_hero" reviewedAt="2026-11-25" reviewedLabel="Revisado el 25 de noviembre de 2026" image={{ src: "/images/articles/como-usar-didi-en-china/didi-car-cover.png", alt: "Coche con el logotipo de DiDi circulando por una calle urbana de China", width: 1302, height: 836, caption: "Imagen aportada para esta guía. Fotografía ilustrativa: no documenta una reserva ni representa el vehículo que se te asignará." }} />
    <article className="content-wrap max-w-4xl py-8">
      <section className="rounded-lg border border-blue-200 bg-blue-50 p-5 sm:p-6"><h2 className="text-xl font-black text-blue-950">Respuesta rápida</h2><p className="mt-2 leading-7 text-blue-950">DiDi permite solicitar un coche desde su app o, según el servicio disponible, desde WeChat o Alipay. Antes de viajar, prueba el registro y el método de pago. Para cada trayecto, confirma el destino, ajusta el punto de recogida, mira el precio mostrado y verifica la matrícula antes de entrar. Un número extranjero o una tarjeta internacional pueden funcionar, pero no están garantizados.</p></section>
      <figure className="my-8 flex flex-col items-center rounded-lg border border-slate-200 bg-white p-5">
        <Image src="/images/articles/como-usar-didi-en-china/didi-logo.png" alt="Logotipo de DiDi" width={742} height={620} className="h-auto w-full max-w-[180px]" />
        <figcaption className="mt-3 text-center text-sm text-slate-600">Logotipo de DiDi. Imagen aportada para esta guía.</figcaption>
      </figure>
      <ContentSection title="Antes de pedir un coche"><p>Instala la app y comprueba si puedes iniciar sesión con tu número. Si se solicita un código, verifica que lo recibes. Prepara una conexión móvil que funcione en China: consulta la guía de <TrackedLink href="/es/internet-esim-china/" eventLabel="didi_internet" className="font-bold text-blue-700 underline">internet y eSIM</TrackedLink>. Guarda la dirección de tu hotel en caracteres chinos y, si puedes, también una captura sin conexión.</p><p className="mt-4">Revisa las opciones de pago que aparezcan en tu cuenta. El acceso mediante WeChat o Alipay es otra posibilidad descrita por la guía oficial de Shanghái, pero conviene configurarlo y probarlo con antelación. Una tarjeta emitida fuera de China puede requerir verificación y no siempre se acepta en cada producto. Consulta <TrackedLink href="/es/como-pagar-en-china/" eventLabel="didi_payments" className="font-bold text-blue-700 underline">cómo pagar en China</TrackedLink> y conserva un método de respaldo.</p></ContentSection>
      <ContentSection title="Cómo pedir el coche, paso a paso"><Checklist items={["Abre DiDi o el acceso disponible desde WeChat o Alipay y escribe tu destino. Comprueba que el resultado corresponde al lugar correcto.", "Ajusta el punto de recogida en el mapa. En aeropuertos y estaciones, sigue la señalización local del área de recogida y revisa el punto indicado por la app.", "Elige el tipo de coche y revisa la estimación de precio y las condiciones que muestra la pantalla antes de confirmar.", "Cuando se asigne conductor, sigue su posición y comprueba matrícula y datos del vehículo. No subas si la matrícula no coincide.", "Al terminar, revisa el importe final y el método de cobro que figure en la app."]} /><p className="mt-5">El precio mostrado antes de pedir el coche es una referencia de la opción elegida; revisa el importe final en la aplicación. Si el conductor llama y no compartís idioma, utiliza la mensajería o muestra la dirección en chino.</p></ContentSection>
      <figure className="my-8 overflow-hidden rounded-lg border border-slate-200 bg-white">
        <Image src="/images/articles/como-usar-didi-en-china/night-navigation.png" alt="Pantalla de navegación en un coche durante un trayecto nocturno" width={1018} height={670} className="h-auto w-full" />
        <figcaption className="p-4 text-sm text-slate-600">Imagen aportada para esta guía. Muestra la navegación durante un trayecto; no es una captura de la reserva en DiDi.</figcaption>
      </figure>
      <ContentSection title="Otras aplicaciones para pedir un coche en China"><p>DiDi no es la única opción. Gaode (Amap) combina mapas y solicitud de coches; Cao Cao Mobility (曹操出行) y T3 Chuxing (T3出行) son otras plataformas de transporte. La disponibilidad depende de la ciudad y del servicio. Antes de contar con cualquiera de ellas como alternativa, comprueba en tu propio teléfono si puedes registrarte, entender la interfaz y completar el pago: no damos por hecho que admitan tu número extranjero, tu idioma o tu tarjeta.</p><p className="mt-4">Si ya utilizas Alipay o WeChat, también puedes comprobar sus accesos para pedir un coche. Elige una opción que hayas probado antes de salir; instalar varias aplicaciones no garantiza que puedas reservar un trayecto.</p></ContentSection>
      <ContentSection title="Si falla la app: un plan B realista"><p>Si no llega el código o el mapa no carga, cambia a una conexión disponible y vuelve a comprobar el número y el punto de recogida. Si ya tienes configurado WeChat o Alipay, comprueba si puedes solicitar el trayecto desde allí. Evita repetir pedidos sin confirmar si hay uno activo.</p><p className="mt-4">Si el pago o la solicitud siguen fallando, enseña la dirección en chino al personal del hotel o al mostrador de transporte y pide orientación para un taxi autorizado. En aeropuertos y estaciones, sigue la señalización oficial de taxis. Conserva la dirección y un medio de pago alternativo antes de salir del alojamiento. Puedes preparar estos datos en el <TrackedLink href="/es/checker/" eventLabel="didi_checker" className="font-bold text-blue-700 underline">plan de llegada</TrackedLink> y repasarlos con la <TrackedLink href="/es/lista-para-viajar-a-china/" eventLabel="didi_checklist" className="font-bold text-blue-700 underline">lista para viajar a China</TrackedLink>.</p></ContentSection>
      <FAQSection items={faqs} />
      <ContentSection title="Fuentes"><ul className="list-disc space-y-2 pl-6"><li><a className="text-blue-700 underline" href="https://english.shanghai.gov.cn/en-Individuals-MobileandInternet-Popularapps/20260826/4e46975d38f148cb9cf830021d349c46.html">Gobierno de Shanghái: guía de uso de DiDi</a></li><li><a className="text-blue-700 underline" href="https://english.www.gov.cn/2025special/bizexpatsinchina2025/">Gobierno de China: guía de transporte, telefonía y pagos para extranjeros</a></li><li><a className="text-blue-700 underline" href="https://english.shanghai.gov.cn/en-Transportation/20250919/5dd5b4725b7344cab776d3ddcbce224d.html">Gobierno de Shanghái: proveedores de taxi y coches por app, incluido Gaode</a></li><li><a className="text-blue-700 underline" href="https://english.shanghai.gov.cn/en-Individuals-HigherEducation-PredepartureGuide/20260824/d373ee2436f44e9e8b5fa5708d05e362.html">Gobierno de Shanghái: Cao Cao Mobility</a></li><li><a className="text-blue-700 underline" href="https://www.t3go.cn/index.html">T3 Chuxing: sitio oficial de la plataforma</a></li></ul><p className="mt-3 text-sm text-slate-600">Fuentes consultadas el 25 de noviembre de 2026. Los menús, métodos de pago y condiciones pueden cambiar; verifica lo que aparece en tu cuenta antes de pedir el trayecto.</p></ContentSection>
    </article>
  </main><SiteFooter /></div>;
}

