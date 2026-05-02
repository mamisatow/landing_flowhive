import { motion } from 'framer-motion'
import { Smartphone, Users, Globe, ClipboardList } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.10 } },
}

const staggerItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

interface Feature {
  icon: LucideIcon
  title: string
  text: string
}

const features: Feature[] = [
  {
    icon: Smartphone,
    title: '100% Adaptable al Celular',
    text: 'Gestiona tus citas, revisa tus ingresos y bloquea horarios directamente desde tu teléfono, estés donde estés.',
  },
  {
    icon: Users,
    title: 'Gestión de Equipo (Staff)',
    text: '¿Tienes más barberos? Crea perfiles para tu equipo, cada uno con su propia agenda, enlace de reservas y registro de comisiones.',
  },
  {
    icon: Globe,
    title: 'Mini Web Integrada',
    text: 'Tu enlace de reservas funciona como una página web profesional donde puedes mostrar tu logo, galería de cortes y mapa de ubicación.',
  },
  {
    icon: ClipboardList,
    title: 'Historial de Clientes',
    text: 'Registra qué tipo de corte prefiere cada cliente, qué productos usa y con qué frecuencia te visita para brindar una atención VIP.',
  },
]

export default function MoreFeatures() {
  return (
    <section style={{ backgroundColor: 'hsl(215, 28%, 17%)', padding: '6rem 0' }}>
      {/* Header */}
      <div className="section-header">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="liquid-glass font-body"
            style={{
              display: 'inline-block',
              borderRadius: '9999px',
              padding: '0.375rem 1rem',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              marginBottom: '1.5rem',
              color: 'rgba(255,255,255,0.6)',
            }}
          >
            MÁS HERRAMIENTAS
          </span>
          <h2
            className="font-heading"
            style={{
              fontWeight: 700,
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              lineHeight: 0.95,
              letterSpacing: '-0.02em',
              color: 'hsl(0, 0%, 100%)',
              marginBottom: '1rem',
            }}
          >
            Diseñado para cubrir cada detalle de tu local.
          </h2>
          <p
            className="font-body"
            style={{
              fontWeight: 300,
              fontSize: 'clamp(0.875rem, 2vw, 1rem)',
              lineHeight: 1.7,
              color: 'rgba(255,255,255,0.55)',
            }}
          >
            FlowHive va más allá de un simple calendario. Descubre todo lo que incluye tu cuenta para facilitar tu día a día.
          </p>
        </motion.div>
      </div>

      {/* Cards Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="container-wide grid-4-cols"
      >
        {features.map((feature, i) => {
          const Icon = feature.icon
          return (
            <motion.div
              key={i}
              variants={staggerItem}
              className="liquid-glass"
              style={{
                borderRadius: '1rem',
                padding: '1.5rem 2rem',
                transition: 'transform 0.3s',
              }}
            >
              <div
                className="liquid-glass-strong"
                style={{
                  borderRadius: '9999px',
                  width: '2.5rem',
                  height: '2.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon style={{ width: '18px', height: '18px', color: 'rgba(255,255,255,0.7)' }} />
              </div>
              <h3
                className="font-heading"
                style={{
                  fontWeight: 700,
                  fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                  color: 'hsl(0, 0%, 100%)',
                  marginTop: '1.25rem',
                  marginBottom: '0.75rem',
                }}
              >
                {feature.title}
              </h3>
              <p
                className="font-body"
                style={{
                  fontWeight: 300,
                  fontSize: '0.875rem',
                  lineHeight: 1.7,
                  color: 'rgba(255,255,255,0.55)',
                }}
              >
                {feature.text}
              </p>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
