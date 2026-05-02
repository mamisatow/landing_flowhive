import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const staggerContainer = { hidden: {}, visible: { transition: { staggerChildren: 0.10 } } }
const staggerItem = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] as const } } }

const plans = [
  {
    name: 'Independiente', priceMonthly: 0, priceYearly: 0, period: '/mes',
    description: 'Ideal para barberos que trabajan solos y quieren digitalizarse.',
    features: ['Agenda online básica', 'Hasta 50 reservas al mes', 'Enlace web personalizado'],
    button: 'Empezar Gratis', highlighted: false, badge: null,
  },
  {
    name: 'Pro Barbería', priceMonthly: 19, priceYearly: Math.round(19 * 12 * 0.8 / 12), period: '/mes',
    description: 'Para locales con más movimiento que buscan automatizar todo.',
    features: ['Citas ilimitadas', 'Recordatorios automáticos (cero inasistencias)', 'Panel de finanzas y métricas', 'Gestión de hasta 3 barberos en el equipo'],
    button: 'Prueba Pro Gratis por 14 días', highlighted: true, badge: 'Más popular',
  },
  {
    name: 'Élite', priceMonthly: 39, priceYearly: Math.round(39 * 12 * 0.8 / 12), period: '/mes',
    description: 'La solución completa para franquicias o locales grandes.',
    features: ['Barberos y staff ilimitados', 'Gestión de múltiples sucursales', 'Reportes financieros exportables', 'Soporte técnico prioritario 24/7'],
    button: 'Obtener Élite', highlighted: false, badge: null,
  },
]

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <section style={{ backgroundColor: 'hsl(221, 39%, 11%)', padding: '6rem 0' }} id="precios">
      <div className="section-header" style={{ marginBottom: '2rem' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
          <span className="liquid-glass font-body" style={{ display: 'inline-block', borderRadius: '9999px', padding: '0.375rem 1rem', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase' as const, marginBottom: '1.5rem', color: 'rgba(255,255,255,0.6)' }}>
            PLANES A TU MEDIDA
          </span>
          <h2 className="font-heading" style={{ fontWeight: 700, fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 0.95, letterSpacing: '-0.02em', color: '#fff', marginBottom: '1rem' }}>
            Un precio simple, diseñado para que crezcas.
          </h2>
          <p className="font-body" style={{ fontWeight: 300, fontSize: 'clamp(0.875rem, 2vw, 1rem)', lineHeight: 1.7, color: 'rgba(255,255,255,0.55)' }}>
            Empieza sin riesgo y mejora tu plan a medida que tu agenda se llena de clientes.
          </p>
        </motion.div>
      </div>

      {/* Toggle */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '3.5rem' }}>
        <div className="liquid-glass" style={{ borderRadius: '9999px', padding: '0.25rem', display: 'inline-flex' }}>
          <button onClick={() => setIsYearly(false)} className="font-body" style={{ borderRadius: '9999px', padding: '0.5rem 1.25rem', fontSize: '0.875rem', fontWeight: 500, border: 'none', cursor: 'pointer', transition: 'all 0.3s', ...(!isYearly ? { backgroundColor: '#fff', color: 'hsl(221, 39%, 11%)' } : { backgroundColor: 'transparent', color: 'rgba(255,255,255,0.5)' }) }}>
            Mensual
          </button>
          <button onClick={() => setIsYearly(true)} className="font-body" style={{ borderRadius: '9999px', padding: '0.5rem 1.25rem', fontSize: '0.875rem', fontWeight: 500, border: 'none', cursor: 'pointer', transition: 'all 0.3s', ...(isYearly ? { backgroundColor: '#fff', color: 'hsl(221, 39%, 11%)' } : { backgroundColor: 'transparent', color: 'rgba(255,255,255,0.5)' }) }}>
            Anual
            <span style={{ marginLeft: '0.375rem', fontSize: '0.75rem', fontWeight: 600, color: 'hsl(45, 93%, 50%)' }}>-20%</span>
          </button>
        </div>
      </div>

      {/* Plans Grid */}
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} className="container-medium grid-3-cols">
        {plans.map((plan, i) => {
          const price = isYearly ? plan.priceYearly : plan.priceMonthly
          return (
            <motion.div key={i} variants={staggerItem} className="liquid-glass" style={{ borderRadius: '1rem', padding: '2rem', position: 'relative' as const, ...(plan.highlighted ? { boxShadow: '0 0 60px rgba(245, 158, 11, 0.08), inset 0 1px 1px rgba(255,255,255,0.15)', outline: '2px solid rgba(255,255,255,0.20)', outlineOffset: '-2px' } : {}) }}>
              {plan.badge && (
                <span className="font-body" style={{ position: 'absolute' as const, top: '-0.75rem', left: '50%', transform: 'translateX(-50%)', borderRadius: '9999px', padding: '0.25rem 0.75rem', fontSize: '0.75rem', fontWeight: 600, backgroundColor: 'hsl(45, 93%, 50%)', color: 'hsl(221, 39%, 11%)' }}>
                  {plan.badge}
                </span>
              )}
              <h3 className="font-heading" style={{ fontWeight: 700, fontSize: '1.25rem', color: '#fff', marginBottom: '0.5rem' }}>{plan.name}</h3>
              <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
                <span className="font-heading" style={{ fontWeight: 700, fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', color: '#fff' }}>${price}</span>
                <span className="font-body" style={{ fontWeight: 300, fontSize: '0.875rem', color: 'rgba(255,255,255,0.45)' }}>{plan.period}</span>
              </div>
              <p className="font-body" style={{ fontWeight: 300, fontSize: '0.875rem', marginTop: '1rem', marginBottom: '1.5rem', color: 'rgba(255,255,255,0.55)' }}>{plan.description}</p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column' as const, gap: '0.75rem', marginBottom: '2rem' }}>
                {plan.features.map((feature, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <Check style={{ width: '1rem', height: '1rem', marginTop: '0.125rem', flexShrink: 0, color: 'hsl(45, 93%, 50%)' }} />
                    <span className="font-body" style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.65)' }}>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`font-body ${plan.highlighted ? '' : 'liquid-glass-strong'}`} style={{ width: '100%', borderRadius: '9999px', padding: '0.75rem', fontWeight: 600, fontSize: '0.875rem', letterSpacing: '0.02em', border: 'none', cursor: 'pointer', transition: 'all 0.3s', ...(plan.highlighted ? { backgroundColor: '#fff', color: 'hsl(221, 39%, 11%)' } : { color: '#fff', backgroundColor: 'transparent' }) }}>
                {plan.button}
              </button>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
