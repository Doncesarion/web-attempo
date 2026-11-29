import type { Metadata } from "next"
import Script from "next/script"
import {
  HeroSection,
  ContrasteSection,
  ROISection,
  FeaturesSection,
  ScreenshotsSection,
  AttiaSection,
  OnboardingSection,
  TestimonialsSection,
  CTASection,
  HomePricingSection,
} from "@/components/HomeAnimations"

export const metadata: Metadata = {
  title: "attempo | El primer ARM para negocios con citas en Chile",
  description:
    "attempo es el primer Appointment Relationship Manager (ARM) para Chile. Cobra al reservar, elimina inasistencias, agenda online 24/7 y chatbot IA en WhatsApp. Para psicólogos, barberías, spas, restaurantes y cualquier negocio con citas. Prueba gratis 14 días.",
  alternates: { canonical: "https://attempo.cl" },
  keywords: [
    "ARM appointment relationship manager Chile",
    "sistema de agendamiento online Chile",
    "agenda online Chile",
    "software agendamiento Chile",
    "cómo eliminar inasistencias consultorio",
    "cobro anticipado citas Chile",
    "chatbot ia agendamiento Chile",
    "agenda online psicólogos Chile",
    "agenda online barberías Chile",
    "agenda online spa Chile",
    "recordatorios automáticos WhatsApp citas",
    "attempo vs agendapro",
    "attempo vs vambe",
  ],
  openGraph: {
    title: "attempo | El primer ARM para negocios con citas en Chile",
    description:
      "El primer Appointment Relationship Manager para Chile: cobra al reservar, elimina inasistencias y atiende en WhatsApp las 24 horas. Para psicólogos, barberías, spas, restaurantes y más.",
    url: "https://attempo.cl",
    siteName: "attempo",
    type: "website",
    images: [{ url: "https://attempo.cl/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "attempo | El primer ARM para negocios con citas en Chile",
    description:
      "El primer ARM (Appointment Relationship Manager) para Chile. Cobra al reservar, chatbot IA 24/7 en WhatsApp y 0% de comisión por cita.",
    images: ["https://attempo.cl/opengraph-image"],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://attempo.cl/#product",
      name: "attempo",
      alternateName: "attempo ARM",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Appointment Relationship Manager",
      operatingSystem: "Web",
      description:
        "attempo es el primer ARM (Appointment Relationship Manager) para negocios con citas en Chile. Gestiona la relación completa desde la reserva: cobra anticipado para eliminar inasistencias, envía recordatorios automáticos por WhatsApp y mantiene un chatbot IA activo las 24 horas en WhatsApp, Instagram y Messenger.",
      featureList: [
        "Agenda online 24/7 con link personalizado",
        "Cobro anticipado al reservar (Webpay, Mercado Pago, Klap)",
        "Chatbot IA Attia para WhatsApp, Instagram y Messenger",
        "Recordatorios automáticos por WhatsApp",
        "Boletas de honorarios SII integradas",
        "0% de comisión por cita",
        "Google Calendar sincronizado",
        "Base de clientes con historial",
        "Reportes y métricas de negocio",
        "Paquetes de sesiones prepagadas",
      ],
      offers: [
        {
          "@type": "Offer",
          name: "Plan Inicio",
          price: "24990",
          priceCurrency: "CLP",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            billingDuration: "P1M",
          },
        },
        {
          "@type": "Offer",
          name: "Plan Pro",
          price: "44990",
          priceCurrency: "CLP",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            billingDuration: "P1M",
          },
        },
        {
          "@type": "Offer",
          name: "Plan Business",
          price: "119990",
          priceCurrency: "CLP",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            billingDuration: "P1M",
          },
        },
      ],
      provider: { "@id": "https://attempo.cl/#organization" },
      url: "https://attempo.cl",
      screenshot: "https://attempo.cl/desktop-agenda.png",
    },
    {
      "@type": "HowTo",
      "@id": "https://attempo.cl/#howto-setup",
      name: "Cómo activar attempo en menos de 10 minutos",
      description: "Pasos para configurar attempo y empezar a recibir reservas con cobro anticipado",
      totalTime: "PT10M",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Crea tu cuenta gratis",
          text: "Registra tu negocio en 2 minutos en app.attempo.cl/registro. Sin tarjeta de crédito, sin letra chica. Tienes 14 días para probar todo.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Configura tu agenda",
          text: "Agrega tus servicios, precios y horarios disponibles. El sistema genera tu link de reservas personalizado al instante. La mayoría lo termina en menos de 10 minutos.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Comparte tu link y empieza a recibir citas",
          text: "Ponlo en tu Instagram, WhatsApp o sitio web. Desde ese momento, attempo cobra, confirma y recuerda por ti.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "¿Qué es un ARM y en qué se diferencia de una agenda online?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Un ARM (Appointment Relationship Manager) gestiona la relación completa con el cliente desde que reserva hasta que vuelve. Una agenda guarda horarios. Un CRM guarda contactos. Un ARM cobra al reservar para eliminar inasistencias, envía recordatorios automáticos, responde preguntas por IA las 24 horas y mantiene el historial completo del cliente. attempo es el primer ARM para negocios con citas en Chile.",
          },
        },
        {
          "@type": "Question",
          name: "¿Qué es attempo?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "attempo es el primer Appointment Relationship Manager (ARM) para negocios con citas en Chile. Incluye agenda online 24/7, cobro anticipado al reservar, chatbot IA Attia para WhatsApp e Instagram, recordatorios automáticos por WhatsApp, boletas SII y reportes de negocio. Disponible desde $24.990/mes con 14 días de prueba gratuita.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cómo elimina attempo las inasistencias?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "attempo cobra la seña o el monto total al momento de confirmar la reserva. El cliente no puede reservar sin pagar. Esto elimina el 80% de las inasistencias. Además, los recordatorios automáticos por WhatsApp (confirmación inmediata, 48 horas antes y 2 horas antes) reducen los olvidos. Valentina Mora, psicóloga en Santiago, bajó de 5 inasistencias mensuales a 1 y recuperó $180.000 al mes.",
          },
        },
        {
          "@type": "Question",
          name: "¿En qué se diferencia attempo de AgendaPro?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "attempo incluye cobro anticipado nativo, chatbot IA (Attia) en WhatsApp e Instagram y boletas SII integradas, con 0% de comisión por cita. AgendaPro es más orientado a grandes empresas y cadenas. attempo está diseñado para profesionales independientes y pequeños centros en Chile que quieren eliminar inasistencias y automatizar su atención.",
          },
        },
        {
          "@type": "Question",
          name: "¿En qué se diferencia attempo de Vambe?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ambos incluyen IA para WhatsApp. attempo agrega cobro anticipado integrado al momento de la reserva, boleta de honorarios SII, gestión de múltiples profesionales y 0% de comisión. Vambe está más orientado a captación de leads por conversación. attempo es una plataforma completa de ARM para negocios con citas.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cuánto cuesta attempo?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "attempo tiene planes desde $24.990 CLP al mes: Plan Inicio ($24.990), Plan Pro ($44.990) y Plan Business con chatbot IA Attia ($119.990). Todos incluyen 14 días de prueba gratuita sin tarjeta de crédito. 0% de comisión por cita en todos los planes.",
          },
        },
        {
          "@type": "Question",
          name: "¿Qué es Attia?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Attia es el chatbot IA de attempo. Responde en WhatsApp, Instagram y Messenger las 24 horas: agenda citas, confirma pagos y recupera citas canceladas ofreciendo horarios alternativos. Está incluido en el Plan Business y disponible como plan independiente desde $39.990/mes.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cómo funcionan los recordatorios automáticos de attempo?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "attempo envía recordatorios automáticos por WhatsApp en tres momentos: confirmación inmediata al reservar, recordatorio 48 horas antes y recordatorio 2 horas antes de la cita. Todo sin intervención del profesional.",
          },
        },
      ],
    },
  ],
}

export default function HomePage() {
  return (
    <>
      <Script
        id="jsonld-home"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex flex-col">
        <HeroSection />
        <TestimonialsSection />
        <ContrasteSection />
        <ROISection />
        <FeaturesSection />
        <ScreenshotsSection />
        <AttiaSection />
        <HomePricingSection />
        <OnboardingSection />
        <CTASection />
      </div>
    </>
  )
}
