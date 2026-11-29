"use client"

import React, { useState } from "react"
import { m, AnimatePresence } from "framer-motion"
import { Building2, Activity, Brain, Sparkles } from "lucide-react"

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const } },
}
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }

// ─── SVG Icons ────────────────────────────────────────────────────────────────
const CheckIcon = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="8" fill="currentColor" fillOpacity="0.15" />
    <path d="M4.5 8l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const DashIcon = () => (
  <svg className="w-4 h-4 text-gray-300" viewBox="0 0 16 16" fill="none"><path d="M4 8h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
)
const ChevronIcon = ({ open }: { open: boolean }) => (
  <svg className={`w-5 h-5 text-[#6C5CE4] transition-transform duration-200 ${open ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="none">
    <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const GiftIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 12 20 22 4 22 4 12" /><rect x="2" y="7" width="20" height="5" /><line x1="12" y1="22" x2="12" y2="7" />
    <path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z" /><path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z" />
  </svg>
)
const ShieldIcon = () => (
  <svg className="w-8 h-8 text-[#6C5CE4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" />
  </svg>
)
const ZapIcon = () => (
  <svg className="w-6 h-6 text-[#6C5CE4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
)
const ChatIcon = () => (
  <svg className="w-6 h-6 text-[#6C5CE4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
  </svg>
)
const UnlockIcon = () => (
  <svg className="w-6 h-6 text-[#6C5CE4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 019.9-1" />
  </svg>
)
const BuildingIcon = () => (
  <svg className="w-10 h-10 text-white opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
  </svg>
)

// ─── Datos ────────────────────────────────────────────────────────────────────
const planes = [
  {
    id: "inicio",
    nombre: "Inicio",
    tag: "Para empezar",
    mensual: 24990,
    anual: 239900,
    desc: "Digitaliza tu agenda, recibe cobros online y envía recordatorios automáticos. Sin complicaciones.",
    popular: false,
    cta: "Empieza gratis",
    href: "https://app.attempo.cl/registro",
    nota: "2,59% de comisión en pagos con tarjeta (MercadoPago)",
    features: [
      "Perfil de agendamiento online",
      "Agenda y calendario digital",
      "Servicios ilimitados",
      "Recordatorios por correo y WhatsApp",
      "Pagos por transferencia y tarjeta",
      "Evaluaciones en tu perfil",
      "Fichas clínicas",
      "Marcar citas como pagadas",
      "Soporte vía chat",
    ],
  },
  {
    id: "pro",
    nombre: "Pro",
    tag: "Si emites boletas",
    mensual: 44990,
    anual: 431900,
    desc: "Emite boletas electrónicas y cobra sin comisión — attempo cubre el 2,59% de MercadoPago por ti. Todo por $20.000 más al mes.",
    popular: true,
    cta: "Empieza gratis",
    href: "https://app.attempo.cl/registro",
    nota: "attempo cubre el 2,59% de MercadoPago en cada cobro. Con más de $775.000 en pagos al mes, la diferencia del plan se paga sola. Si además quieres el chatbot IA, el siguiente paso es el Plan Business.",
    features: [
      "Todo lo del plan Inicio",
      "Emisión de boletas electrónicas",
      "Sin costo en transferencias",
    ],
  },
  {
    id: "clinica",
    nombre: "Business",
    tag: "Automatización total IA",
    mensual: 119990,
    anual: 1151900,
    desc: "El sistema completo: agenda, boletas, chatbot IA con 5.000 mensajes/mes y todas las automatizaciones conectadas en uno solo.",
    popular: false,
    cta: "Empieza gratis",
    href: "https://app.attempo.cl/registro",
    nota: "El chatbot Attia del plan Business está integrado con tu agenda y cobros: cobra antes de confirmar la cita, recupera clientes que cancelaron y envía confirmaciones y evaluaciones automáticas. Funciones que un chatbot independiente no puede hacer.",
    features: [
      "Todo lo del plan Pro",
      "Chatbot IA en WhatsApp, Instagram y Messenger 24/7",
      "5.000 mensajes IA incluidos/mes",
      "Cobro automático por WhatsApp",
      "Recuperación de citas por IA",
      "Pipeline de leads integrado",
      "WhatsApps de confirmación automáticos",
      "WhatsApp de evaluación post-cita",
      "Reportes avanzados",
      "Personalización de colores del perfil",
      "Soporte prioritario (chat, correo y WhatsApp)",
    ],
  },
]

type CeldaVal = boolean | string
const categorias: { nombre: string; rows: { label: string; inicio: CeldaVal; pro: CeldaVal; clinica: CeldaVal }[] }[] = [
  {
    nombre: "Agenda y gestión",
    rows: [
      { label: "Perfil de agendamiento online",     inicio: true,     pro: true,        clinica: true },
      { label: "Agenda y calendario digital",       inicio: true,     pro: true,        clinica: true },
      { label: "Servicios ilimitados",              inicio: true,     pro: true,        clinica: true },
      { label: "Recordatorios correo y WhatsApp",   inicio: true,     pro: true,        clinica: true },
      { label: "Fichas clínicas",                   inicio: true,     pro: true,        clinica: true },
      { label: "Marcar citas como pagadas",         inicio: true,     pro: true,        clinica: true },
      { label: "Evaluaciones en tu perfil",         inicio: true,     pro: true,        clinica: true },
      { label: "Reportes avanzados",                inicio: false,    pro: false,       clinica: true },
      { label: "Personalización de colores",        inicio: false,    pro: false,       clinica: true },
    ],
  },
  {
    nombre: "Pagos y facturación",
    rows: [
      { label: "Pagos por transferencia y tarjeta",  inicio: true,          pro: true,           clinica: true },
      { label: "Comisión en pagos con tarjeta",      inicio: "2,59% (MP)",  pro: "Sin costo",    clinica: "Sin costo" },
      { label: "Comisión débito (tarjeta)",          inicio: "1,49% + IVA", pro: "1,49% + IVA",  clinica: "1,49% + IVA" },
      { label: "Comisión crédito (tarjeta)",        inicio: "2,95% + IVA", pro: "2,95% + IVA",  clinica: "2,95% + IVA" },
      { label: "Emisión de boletas electrónicas",   inicio: false,         pro: true,           clinica: true },
      { label: "Cobro automático por WhatsApp",     inicio: false,         pro: false,          clinica: true },
    ],
  },
  {
    nombre: "Inteligencia artificial",
    rows: [
      { label: "Chatbot IA en WhatsApp 24/7",          inicio: false, pro: false, clinica: true },
      { label: "Mensajes IA incluidos/mes",             inicio: false, pro: false, clinica: "5.000 msj" },
      { label: "Recuperación de citas por IA",         inicio: false, pro: false, clinica: true },
      { label: "Pipeline de leads integrado",          inicio: false, pro: false, clinica: true },
      { label: "WhatsApps de confirmación automáticos",inicio: false, pro: false, clinica: true },
    ],
  },
  {
    nombre: "Soporte",
    rows: [
      { label: "Soporte vía chat",                     inicio: true,  pro: true,  clinica: true },
      { label: "Soporte vía correo y WhatsApp",        inicio: false, pro: false, clinica: true },
    ],
  },
]

const faqs = [
  { q: "¿Cómo funciona el cobro?", a: "Si pagas mensual, el cobro es automático cada mes. Si eliges anual, pagas una sola vez y equivale a 10 meses (ahorras 2 meses completos). Siempre recibirás un correo antes de cada cobro. Puedes cancelar en cualquier momento." },
  { q: "¿Puedo pagar el plan anual en cuotas?", a: "Sí. Tenemos convenio de hasta 12 cuotas sin interés con tarjeta de crédito de cualquier banco. Puedes darte de baja en cualquier momento sin costo adicional." },
  { q: "¿Hay comisión en los pagos con tarjeta?", a: "MercadoPago cobra un 2,59% por cada pago con tarjeta. En el plan Inicio esa comisión la paga el profesional directamente a MercadoPago. En los planes Pro y Business, attempo cubre ese costo por ti, así que recibes el monto completo." },
  { q: "¿Qué pasa cuando termina la prueba gratis?", a: "Al terminar los 14 días, te pedimos que elijas un plan. Si no lo haces, tu cuenta pasa a modo limitado. No se cobra nada sin que tú lo confirmes primero." },
  { q: "¿Puedo cambiar de plan?", a: "Sí, en cualquier momento. Si subes de plan, el cambio aplica de inmediato. Si bajas, aplica al inicio del siguiente período." },
  { q: "¿Los precios incluyen IVA?", a: "No. Los precios mostrados son antes de IVA (19%). El total con IVA se detalla al momento de suscribirte." },
  { q: "¿Los precios son fijos?", a: "Sí. A diferencia de otras plataformas que usan UF, en attempo los precios están en pesos chilenos fijos. Lo que ves es lo que pagas, sin sorpresas por variaciones de la UF." },
]

function formatCLP(n: number) {
  return "$" + n.toLocaleString("es-CL")
}

function Celda({ val, popular }: { val: CeldaVal; popular?: boolean }) {
  if (val === true) return <CheckIcon className={`w-5 h-5 mx-auto ${popular ? "text-[#6C5CE4]" : "text-[#6C5CE4]"}`} />
  if (val === false) return <span className="flex justify-center"><DashIcon /></span>
  return <span className={`text-xs font-medium ${popular ? "text-[#6C5CE4]" : "text-gray-500"}`}>{val}</span>
}

export default function PreciosContent() {
  const [ciclo, setCiclo] = useState<"mensual" | "anual">("mensual")
  const [faqAbierta, setFaqAbierta] = useState<number | null>(null)

  return (
    <div className="flex flex-col bg-white">

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="pt-20 pb-10 lg:pt-24 lg:pb-16 px-4 bg-gradient-to-b from-[#f5f3ff] to-white">
        <m.div className="max-w-2xl mx-auto text-center" initial="hidden" animate="visible" variants={stagger}>
          <m.span variants={fadeUp} className="inline-flex items-center gap-2 bg-[#6C5CE4]/10 text-[#6C5CE4] text-sm font-semibold px-4 py-2 rounded-full mb-6">
            <GiftIcon /> 14 días de prueba gratis · Sin compromiso
          </m.span>
          <m.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 leading-[1.1] tracking-tight">
            Planes claros,<br />sin sorpresas
          </m.h1>
          <m.p variants={fadeUp} className="text-lg text-gray-500 mb-10">
            Precios en pesos fijos. Sin UF, sin variaciones. Lo que ves es lo que pagas.
          </m.p>

          {/* Toggle */}
          <m.div variants={fadeUp} className="inline-flex items-center gap-3 bg-gray-100 rounded-full p-1.5">
            <button
              onClick={() => setCiclo("mensual")}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${ciclo === "mensual" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
            >
              Mensual
            </button>
            <button
              onClick={() => setCiclo("anual")}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2 ${ciclo === "anual" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
            >
              Anual
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">−20%</span>
            </button>
          </m.div>

          {ciclo === "anual" && (
            <m.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-green-600 font-medium mt-3">
              Pagas 10 meses, te regalamos 2. El descuento más alto del mercado.
            </m.p>
          )}
        </m.div>
      </section>

      {/* ── Cards ──────────────────────────────────────────────────────────── */}
      <section className="pb-20 px-4">
        <m.div
          className="max-w-5xl mx-auto"
          initial="hidden" animate="visible" variants={stagger}
        >
        <m.div variants={fadeUp} className="text-center mb-8">
          <p className="text-xs font-bold text-[#6C5CE4] uppercase tracking-widest mb-1">Plataforma completa de gestión</p>
          <p className="text-gray-500 text-sm">Agenda, cobros, recordatorios y base de clientes. Escoge el nivel que necesitas.</p>
        </m.div>
        <m.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch"
          variants={stagger}
        >
          {planes.map((plan) => (
            <m.div
              key={plan.id}
              id={plan.id}
              variants={fadeUp}
              className={`relative rounded-2xl flex flex-col border transition-shadow hover:shadow-lg ${
                plan.popular
                  ? "border-[#6C5CE4] shadow-xl shadow-purple-100"
                  : "border-gray-200 shadow-sm"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 inset-x-0 flex justify-center">
                  <span className="bg-[#6C5CE4] text-white text-xs font-bold px-4 py-1 rounded-full shadow">
                    Más popular
                  </span>
                </div>
              )}

              <div className={`p-7 flex flex-col flex-1 ${plan.popular ? "pt-9" : ""}`}>
                {/* Header */}
                <div className="mb-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#6C5CE4] mb-0.5">{plan.tag}</p>
                  <h2 className="text-2xl font-bold text-gray-900">{plan.nombre}</h2>
                  <p className="text-sm text-gray-400 mt-1 leading-snug">{plan.desc}</p>
                </div>

                {/* Precio */}
                <div className="mb-6">
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-extrabold text-gray-900 tracking-tight">
                      {formatCLP(ciclo === "mensual" ? plan.mensual : Math.round(plan.anual / 12))}
                    </span>
                    <span className="text-gray-400 text-sm mb-1">/mes + IVA</span>
                  </div>
                  {ciclo === "anual" ? (
                    <p className="text-sm text-green-600 font-medium mt-1">
                      {formatCLP(plan.anual)}/año · ahorras {formatCLP(plan.mensual * 12 - plan.anual)}
                    </p>
                  ) : (
                    <p className="text-xs text-gray-400 mt-1">
                      o {formatCLP(Math.round(plan.anual / 12))}/mes pagando anual
                    </p>
                  )}
                </div>

                {/* CTA */}
                <a
                  href={plan.href}
                  className={`block text-center text-sm font-bold py-3.5 px-6 rounded-xl transition-all duration-150 cursor-pointer mb-6 ${
                    plan.popular
                      ? "bg-[#6C5CE4] text-white hover:bg-[#5b4dd0] shadow-sm"
                      : "border-2 border-gray-200 text-gray-700 hover:border-[#6C5CE4] hover:text-[#6C5CE4]"
                  }`}
                >
                  {plan.cta}
                </a>

                {/* Separator */}
                <div className="border-t border-gray-100 mb-5" />

                {/* Features */}
                <ul className="flex flex-col gap-2.5 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckIcon className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#6C5CE4]" />
                      <span className="text-sm text-gray-600 leading-snug">{f}</span>
                    </li>
                  ))}
                  {plan.nota && (
                    <li className="flex items-start gap-2.5 mt-2">
                      <span className="text-xs mt-0.5 text-[#6C5CE4]">·</span>
                      <span className="text-xs font-medium text-[#6C5CE4]">{plan.nota}</span>
                    </li>
                  )}
                </ul>
              </div>
            </m.div>
          ))}
        </m.div>
        </m.div>

        <p className="text-center text-xs text-gray-400 mt-6">Todos los precios en pesos chilenos + IVA.</p>
      </section>

      {/* ── ¿Cuál es para ti? ──────────────────────────────────────────── */}
      <section className="py-12 px-4 bg-gray-50">
        <m.div
          className="max-w-5xl mx-auto"
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}
        >
          <m.p variants={fadeUp} className="text-center text-sm text-gray-400 font-medium mb-5 tracking-wider">¿Cuál es para ti?</m.p>
          <m.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                numero: "01",
                titulo: "Trabajo solo",
                desc: "Quiero digitalizar mi agenda y cobrar online sin complicaciones.",
                recomendacion: "Plan Inicio",
                href: "#inicio",
              },
              {
                numero: "02",
                titulo: "Quiero herramientas avanzadas",
                desc: "Emito boletas y no quiero pagar comisión en transferencias.",
                recomendacion: "Plan Pro",
                href: "#pro",
              },
              {
                numero: "03",
                titulo: "Quiero automatización total",
                desc: "Necesito que el sistema atienda, agende y cobre sin que yo intervenga.",
                recomendacion: "Plan Business",
                href: "#clinica",
              },
            ].map((p) => (
              <a
                key={p.titulo}
                href={p.href}
                className="group flex flex-col gap-3 bg-white hover:bg-[#f5f3ff] border border-gray-200 hover:border-[#6C5CE4]/40 rounded-2xl p-5 transition-all cursor-pointer"
              >
                <span className="text-4xl font-black text-gray-300 group-hover:text-[#6C5CE4]/30 transition-colors leading-none">{p.numero}</span>
                <div>
                  <p className="font-bold text-gray-900 text-sm mb-1">{p.titulo}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{p.desc}</p>
                </div>
                <span className="mt-auto text-xs font-bold text-[#6C5CE4] group-hover:underline">{p.recomendacion} →</span>
              </a>
            ))}
          </m.div>
        </m.div>
      </section>

      {/* ── Planes Attia (Solo Chatbot) ─────────────────────────────────────── */}
      <section id="attia" className="py-20 px-4 bg-[#f5f3ff] border-t-4 border-[#6C5CE4]/20">
        <m.div
          className="max-w-5xl mx-auto"
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={stagger}
        >
          <m.div variants={fadeUp} className="text-center mb-3">
            <span className="inline-flex items-center gap-1.5 bg-[#6C5CE4] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
              Producto separado — solo chatbot IA
            </span>
          </m.div>
          <m.h2 variants={fadeUp} className="text-3xl font-bold text-gray-900 text-center mb-2 tracking-tight">
            Attia — chatbot IA sin agenda
          </m.h2>
          <m.p variants={fadeUp} className="text-gray-500 text-center max-w-xl mx-auto mb-10">
            ¿Tu negocio ya tiene agenda propia y solo necesitas automatizar la atención en WhatsApp, Instagram y Messenger? Estos planes son para ti.
          </m.p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                nombre: "Attia Starter",
                tag: "Para empezar",
                mensajes: 2000,
                precio: 39990,
                popular: false,
                cta: "Empieza gratis",
                href: "https://app.attempo.cl/registro",
              },
              {
                nombre: "Attia Avanzado",
                tag: "Más popular",
                mensajes: 5000,
                precio: 64990,
                popular: true,
                cta: "Empieza gratis",
                href: "https://app.attempo.cl/registro",
              },
              {
                nombre: "Attia Business",
                tag: "Alto volumen",
                mensajes: 8000,
                precio: 89990,
                popular: false,
                cta: "Empieza gratis",
                href: "https://app.attempo.cl/registro",
              },
            ].map((p) => (
              <m.div
                key={p.nombre}
                variants={fadeUp}
                className={`relative rounded-2xl border p-7 flex flex-col ${
                  p.popular
                    ? "border-[#6C5CE4] shadow-lg shadow-[#6C5CE4]/10 bg-white"
                    : "border-gray-200 bg-white"
                }`}
              >
                {p.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-[#6C5CE4] text-white text-xs font-bold px-3 py-1 rounded-full">
                      {p.tag}
                    </span>
                  </div>
                )}
                {!p.popular && (
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">{p.tag}</p>
                )}
                {p.popular && <div className="mb-3" />}
                <h3 className="text-lg font-bold text-gray-900 mb-1">{p.nombre}</h3>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-3xl font-bold text-gray-900">${p.precio.toLocaleString("es-CL")}</span>
                  <span className="text-gray-400 text-sm">/mes</span>
                </div>
                <p className="text-xs text-gray-400 mb-5">+ IVA · {p.mensajes.toLocaleString("es-CL")} mensajes IA/mes</p>

                <ul className="space-y-3 mb-7 flex-1">
                  {[
                    `Hasta ${p.mensajes.toLocaleString("es-CL")} mensajes IA al mes`,
                    "Chatbot Attia con inteligencia artificial",
                    "WhatsApp Business + Instagram + Messenger",
                    "Bandeja unificada de conversaciones",
                    "Base de conocimiento personalizable",
                    "FAQs y tono configurables",
                    "Traspaso a atención humana",
                    "Soporte vía chat",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-[#6C5CE4] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={p.href}
                  className={`w-full text-center text-sm font-bold py-3 rounded-xl transition-colors ${
                    p.popular
                      ? "bg-[#6C5CE4] text-white hover:bg-[#5a4bd1]"
                      : "border border-[#6C5CE4] text-[#6C5CE4] hover:bg-[#6C5CE4] hover:text-white"
                  }`}
                >
                  {p.cta}
                </a>
              </m.div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-6">
            Todos los precios en pesos chilenos + IVA. Los mensajes se envían vía <span className="font-medium text-gray-500">API oficial de WhatsApp Business de Meta</span> — las primeras 1.000 conversaciones de servicio al mes son gratuitas según Meta y ya están incluidas en el plan. Al superar el límite mensual, el chatbot pausa automáticamente y te notificamos para que puedas ampliar tu plan o contratar conversaciones adicionales sin interrumpir tu servicio.
          </p>
        </m.div>
      </section>

      {/* ── Tabla comparativa ──────────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-gray-50">
        <m.div
          className="max-w-5xl mx-auto"
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }} variants={stagger}
        >
          <m.h2 variants={fadeUp} className="text-3xl font-bold text-gray-900 text-center mb-2 tracking-tight">
            Todo lo que incluye cada plan
          </m.h2>
          <m.p variants={fadeUp} className="text-gray-500 text-center mb-10">Sin letra chica.</m.p>

          <m.div variants={fadeUp} className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full min-w-[540px] text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-4 px-6 text-gray-400 font-medium w-1/2">Característica</th>
                  <th className="text-center py-4 px-5 text-gray-600 font-bold">Inicio</th>
                  <th className="text-center py-4 px-5 text-[#6C5CE4] font-bold bg-[#6C5CE4]/5 border-x border-[#6C5CE4]/10">Pro</th>
                  <th className="text-center py-4 px-5 text-gray-600 font-bold">Business</th>
                </tr>
              </thead>
              <tbody>
                {categorias.map((cat, ci) => (
                  <React.Fragment key={`cat-${ci}`}>
                    <tr className="bg-gray-50 border-y border-gray-100">
                      <td colSpan={4} className="py-2.5 px-6 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                        {cat.nombre}
                      </td>
                    </tr>
                    {cat.rows.map((row, ri) => (
                      <tr key={`r-${ci}-${ri}`} className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors">
                        <td className="py-3 px-6 text-gray-600 text-sm">{row.label}</td>
                        <td className="text-center py-3 px-5"><Celda val={row.inicio} /></td>
                        <td className="text-center py-3 px-5 bg-[#6C5CE4]/5 border-x border-[#6C5CE4]/10"><Celda val={row.pro} popular /></td>
                        <td className="text-center py-3 px-5"><Celda val={row.clinica} /></td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
                {/* Precios finales */}
                <tr className="border-t-2 border-gray-200 bg-gray-50">
                  <td className="py-5 px-6 font-bold text-gray-900">
                    {ciclo === "mensual" ? "Precio mensual + IVA" : "Precio anual + IVA"}
                  </td>
                  <td className="text-center py-5 px-5 font-bold text-gray-700">
                    {formatCLP(ciclo === "mensual" ? 24990 : 239900)}
                  </td>
                  <td className="text-center py-5 px-5 bg-[#6C5CE4]/5 border-x border-[#6C5CE4]/10 font-bold text-[#6C5CE4]">
                    {formatCLP(ciclo === "mensual" ? 44990 : 431900)}
                  </td>
                  <td className="text-center py-5 px-5 font-bold text-gray-700">
                    {formatCLP(ciclo === "mensual" ? 119990 : 1151900)}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="py-4 px-6" />
                  <td className="text-center py-4 px-5">
                    <a href="https://app.attempo.cl/registro" className="inline-block min-h-[44px] leading-[44px] text-xs font-bold text-[#6C5CE4] border border-[#6C5CE4] px-5 rounded-xl hover:bg-[#6C5CE4] hover:text-white transition-colors cursor-pointer">
                      Empieza gratis
                    </a>
                  </td>
                  <td className="text-center py-4 px-5 bg-[#6C5CE4]/5 border-x border-[#6C5CE4]/10">
                    <a href="https://app.attempo.cl/registro" className="inline-block min-h-[44px] leading-[44px] text-xs font-bold bg-[#6C5CE4] text-white px-5 rounded-xl hover:bg-[#5b4dd0] transition-colors cursor-pointer">
                      Empieza gratis
                    </a>
                  </td>
                  <td className="text-center py-4 px-5">
                    <a href="https://app.attempo.cl/registro" className="inline-block min-h-[44px] leading-[44px] text-xs font-bold text-[#6C5CE4] border border-[#6C5CE4] px-5 rounded-xl hover:bg-[#6C5CE4] hover:text-white transition-colors cursor-pointer">
                      Empieza gratis
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </m.div>
        </m.div>
      </section>

      {/* ── Para equipos ────────────────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-[#6C5CE4]">
        <m.div
          className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12"
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger}
        >
          <m.div variants={fadeUp} className="flex-1 text-center md:text-left">
            <p className="text-purple-300 text-xs font-bold uppercase tracking-widest mb-3">Para equipos y centros</p>
            <h2 className="text-4xl font-bold text-white mb-4 leading-tight tracking-tight">
              ¿Tienes un equipo<br />o un centro médico?
            </h2>
            <p className="text-purple-200 text-lg mb-8 leading-relaxed">
              Plan multi-profesional con gestión centralizada, facturación del centro y soporte dedicado. Cuéntanos tu caso y armamos una propuesta a medida.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <a href="/contacto" className="inline-flex items-center justify-center min-h-[48px] bg-white text-[#6C5CE4] font-bold text-sm px-7 rounded-xl hover:bg-purple-50 transition-colors cursor-pointer">
                Hablar con el equipo →
              </a>
              <a href="mailto:contacto@attempo.cl" className="inline-flex items-center justify-center min-h-[48px] border border-white/30 text-white font-medium text-sm px-7 rounded-xl hover:bg-white/10 transition-colors cursor-pointer">
                contacto@attempo.cl
              </a>
            </div>
          </m.div>
          <m.div variants={fadeUp} className="grid grid-cols-2 gap-3 flex-shrink-0">
            {([
              { label: "Centros médicos",   Icon: Building2 },
              { label: "Clínicas dentales", Icon: Activity  },
              { label: "Salud mental",      Icon: Brain     },
              { label: "Bienestar y spa",   Icon: Sparkles  },
            ] as { label: string; Icon: React.ElementType }[]).map(({ label, Icon }) => (
              <div key={label} className="bg-white/10 rounded-2xl p-5 text-center w-36">
                <Icon className="w-10 h-10 text-white opacity-80 mx-auto" />
                <p className="text-white text-xs font-semibold mt-2 leading-tight">{label}</p>
              </div>
            ))}
          </m.div>
        </m.div>
      </section>

      {/* ── Comparativa precio real ─────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-gray-950">
        <m.div
          className="max-w-4xl mx-auto"
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}
        >
          <m.div variants={fadeUp} className="text-center mb-12">
            <span className="inline-block bg-[#6C5CE4]/20 text-[#8B7FF0] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5">
              Precio real vs precio de entrada
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight tracking-tight">
              Otros sistemas parten barato.<br />Después cobran los extras.
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              La mayoría de las plataformas de agendamiento cobran el plan base y luego agregan cobros separados por cada funcionalidad clave.
            </p>
          </m.div>

          <m.div variants={fadeUp} className="grid md:grid-cols-2 gap-4">
            {/* Columna otros */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-8 bg-red-500/20 rounded-xl flex items-center justify-center text-red-400 text-sm font-bold">✕</span>
                <p className="text-white/70 font-semibold text-sm tracking-wider">Otros sistemas de agendamiento</p>
              </div>
              <div className="flex flex-col gap-4">
                {[
                  { item: "Plan base (agenda + recordatorios)",  precio: "desde $15.000/mes" },
                  { item: "Recordatorios por WhatsApp",          precio: "+ desde $10.000/mes" },
                  { item: "Chatbot IA para agendar",             precio: "+ desde $200.000/mes" },
                  { item: "Facturación electrónica / boletas",   precio: "+ desde $90.000/mes" },
                  { item: "Pago online integrado",               precio: "+ tarifa separada" },
                ].map(({ item, precio }) => (
                  <div key={item} className="flex items-start justify-between gap-4 border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <p className="text-gray-400 text-sm">{item}</p>
                    <p className="text-red-400 text-sm font-semibold whitespace-nowrap">{precio}</p>
                  </div>
                ))}
                <div className="mt-2 pt-4 border-t border-white/10 flex items-center justify-between">
                  <p className="text-white/50 text-sm font-semibold">Total real mensual</p>
                  <p className="text-red-400 font-bold text-lg">+$315.000/mes</p>
                </div>
              </div>
            </div>

            {/* Columna attempo */}
            <div className="bg-[#6C5CE4]/15 border border-[#6C5CE4]/30 rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-8 bg-[#6C5CE4]/30 rounded-xl flex items-center justify-center text-[#8B7FF0] text-sm font-bold">✓</span>
                <p className="text-[#8B7FF0] font-semibold text-sm tracking-wider">attempo — todo incluido</p>
              </div>
              <div className="flex flex-col gap-4">
                {[
                  "Agenda completa + recordatorios WhatsApp",
                  "Chatbot IA que agenda y cobra solo, 24/7",
                  "Boletas electrónicas (SII / DTEmite)",
                  "Pago con Webpay/Transbank integrado",
                  "Precio fijo en pesos — sin UF, sin sorpresas",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 border-b border-[#6C5CE4]/10 pb-4 last:border-0 last:pb-0">
                    <CheckIcon className="w-5 h-5 text-[#6C5CE4] flex-shrink-0 mt-0.5" />
                    <p className="text-white text-sm">{item}</p>
                  </div>
                ))}
                <div className="mt-2 pt-4 border-t border-[#6C5CE4]/20 flex items-center justify-between">
                  <p className="text-white/70 text-sm font-semibold">Plan Business (todo incluido)</p>
                  <p className="text-[#8B7FF0] font-bold text-lg">$119.990/mes</p>
                </div>
              </div>
            </div>
          </m.div>

          <m.p variants={fadeUp} className="text-center text-gray-500 text-xs mt-6">
            Comparación referencial basada en precios públicos de plataformas de agendamiento con cobros modulares. Los valores son aproximados y pueden variar.
          </m.p>
        </m.div>
      </section>

      {/* ── Garantía ────────────────────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-white">
        <m.div
          className="max-w-3xl mx-auto"
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger}
        >
          <m.div variants={fadeUp} className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#6C5CE4]/10 rounded-2xl mb-4">
              <ShieldIcon />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight">Sin riesgos. Empieza gratis.</h2>
            <p className="text-gray-500">14 días de prueba en cualquier plan. Sin tarjeta. Si no es para ti, no pagas nada.</p>
          </m.div>
          <m.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { icon: <ZapIcon />, title: "Listo en 5 minutos", desc: "Configura tu perfil y empieza a recibir citas en menos de 5 minutos." },
              { icon: <ChatIcon />, title: "Soporte en español", desc: "Equipo chileno disponible por chat cuando lo necesitas. En español, sin esperas." },
              { icon: <UnlockIcon />, title: "Sin permanencia", desc: "Cancela cuando quieras. Sin letras chicas ni compromisos forzados." },
            ].map((item) => (
              <m.div key={item.title} variants={fadeUp} className="bg-[#f5f3ff] rounded-2xl p-6">
                <div className="mb-3">{item.icon}</div>
                <h3 className="font-bold text-gray-900 mb-1.5">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </m.div>
            ))}
          </m.div>
        </m.div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-gray-50">
        <m.div
          className="max-w-2xl mx-auto"
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={stagger}
        >
          <m.h2 variants={fadeUp} className="text-3xl font-bold text-gray-900 text-center mb-10 tracking-tight">
            Preguntas frecuentes
          </m.h2>
          <div className="bg-white rounded-2xl border border-gray-200 divide-y divide-gray-100 overflow-hidden">
            {faqs.map((faq, i) => (
              <m.div key={i} variants={fadeUp}>
                <button
                  onClick={() => setFaqAbierta(faqAbierta === i ? null : i)}
                  className="w-full flex items-center justify-between py-4 px-6 text-left gap-4 cursor-pointer hover:bg-gray-50 transition-colors min-h-[56px]"
                >
                  <span className="font-semibold text-gray-900 text-sm">{faq.q}</span>
                  <ChevronIcon open={faqAbierta === i} />
                </button>
                <AnimatePresence>
                  {faqAbierta === i && (
                    <m.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.25, 0.46, 0.45, 0.94] as const }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                    </m.div>
                  )}
                </AnimatePresence>
              </m.div>
            ))}
          </div>
        </m.div>
      </section>

      {/* ── CTA final ───────────────────────────────────────────────────────── */}
      <section className="py-20 px-4 bg-white">
        <m.div
          className="max-w-xl mx-auto text-center"
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger}
        >
          <m.h2 variants={fadeUp} className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">¿Listo para empezar?</m.h2>
          <m.p variants={fadeUp} className="text-gray-500 mb-8">14 días gratis. Sin tarjeta. Sin letra chica.</m.p>
          <m.a
            variants={fadeUp}
            href="https://app.attempo.cl/registro"
            className="inline-flex items-center justify-center min-h-[52px] bg-[#6C5CE4] text-white font-bold text-base px-10 rounded-xl hover:bg-[#5b4dd0] transition-colors cursor-pointer shadow-lg shadow-purple-200"
          >
            Crear cuenta gratis →
          </m.a>
        </m.div>
      </section>

    </div>
  )
}
