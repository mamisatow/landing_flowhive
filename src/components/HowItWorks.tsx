import { motion } from 'framer-motion'

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

const steps = [
  {
    number: '01',
    title: '1. Configura tus servicios y horarios',
    text: 'Define tus tipos de corte, precios, duración y el personal disponible.\nCrea un perfil digital profesional que refleje la identidad de tu barbería.',
    lineColor: 'hsl(45, 93%, 50%)',
  },
  {
    number: '02',
    title: '2. Comparte tu enlace de reservas',
    text: 'Pon tu link personalizado en Instagram, TikTok o envíalo por WhatsApp. Tus clientes podrán ver tu disponibilidad y agendar su cita por su cuenta, sin intercambiar un solo mensaje.',
    lineColor: 'hsl(0, 72%, 51%)',
  },
  {
    number: '03',
    title: '3. Controla tu agenda y tus ingresos',
    text: 'Recibe notificaciones automáticas con cada nueva reserva. Desde tu panel, confirma asistencias, reduce las inasistencias y lleva un registro exacto de lo que ganas al día.',
    lineColor: 'hsl(210, 90%, 55%)',
  },
]

export default function HowItWorks() {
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
            PROCESO SIMPLIFICADO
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
            Automatiza tu barbería en 3 simples pasos.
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
            Implementar FlowHive no requiere conocimientos técnicos. Configura tu cuenta en minutos y deja que el sistema trabaje por ti 24/7.
          </p>
        </motion.div>
      </div>

      {/* Steps Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="container-medium grid-3-cols"
      >
        {steps.map((step, i) => (
          <motion.div
            key={i}
            variants={staggerItem}
            className="liquid-glass"
            style={{ borderRadius: '1rem', padding: '2rem' }}
          >
            <div
              className="font-heading"
              style={{
                fontSize: 'clamp(3.5rem, 5vw, 4.5rem)',
                lineHeight: 1,
                color: 'rgba(255, 255, 255, 0.22)',
                opacity: 1,
                marginBottom: '1rem',
              }}
            >
              {step.number}
            </div>
            <div
              style={{ width: '2rem', height: '2px', backgroundColor: step.lineColor, marginBottom: '1.25rem' }}
            />
            <h3
              className="font-heading"
              style={{
                fontWeight: 700,
                fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
                letterSpacing: '0.02em',
                color: 'hsl(0, 0%, 100%)',
                marginBottom: '0.75rem',
              }}
            >
              {step.title}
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
              {step.text.split('\n').map((line, j) => (
                <span key={j}>
                  {line}
                  {j < step.text.split('\n').length - 1 && <br />}
                </span>
              ))}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
