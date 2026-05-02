import { motion } from 'framer-motion'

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

const testimonials = [
  {
    quote: '"Antes perdía horas respondiendo mensajes por WhatsApp mientras cortaba. Desde que uso FlowHive, mis clientes agendan solos y mi agenda está siempre organizada."',
    name: 'Martín C.',
    role: 'Dueño de Barbería',
    accentColor: 'hsl(45, 93%, 50%)',
  },
  {
    quote: '"El sistema de recordatorios es increíble. Las inasistencias bajaron a casi cero porque el software le avisa al cliente un día antes de su corte. Un alivio total."',
    name: 'Diego R.',
    role: 'Barbero Independiente',
    accentColor: 'rgba(255,255,255,0.15)',
  },
  {
    quote: '"Por primera vez tengo claro cuánto gano al mes. Ver las gráficas de ingresos y saber qué servicios me dejan más ganancia me ayudó a ordenar el negocio."',
    name: 'Alejandro V.',
    role: 'Administrador',
    accentColor: 'hsl(0, 72%, 51%)',
  },
]

export default function Testimonials() {
  return (
    <section style={{ backgroundColor: 'hsl(221, 39%, 11%)', padding: '6rem 0' }} id="testimonios">
      <div className="section-header">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="liquid-glass font-body" style={{ display: 'inline-block', borderRadius: '9999px', padding: '0.375rem 1rem', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase' as const, marginBottom: '1.5rem', color: 'rgba(255,255,255,0.6)' }}>
            CASOS DE ÉXITO
          </span>
          <h2 className="font-heading" style={{ fontWeight: 700, fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 0.95, letterSpacing: '-0.02em', color: '#fff', textAlign: 'center' as const }}>
            Barberos que ya transformaron su negocio.
          </h2>
        </motion.div>
      </div>

      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} className="container-wide grid-3-cols">
        {testimonials.map((t, i) => (
          <motion.div key={i} variants={staggerItem} className="liquid-glass" style={{ borderRadius: '1rem', padding: '2rem', transition: 'transform 0.3s' }}>
            <div style={{ width: '1.5rem', height: '2px', backgroundColor: t.accentColor, marginBottom: '1.5rem' }} />
            <p className="font-body" style={{ fontWeight: 300, fontSize: '0.875rem', fontStyle: 'italic', lineHeight: 1.72, color: 'rgba(255,255,255,0.72)' }}>{t.quote}</p>
            <div style={{ marginTop: '1.5rem' }}>
              <div className="font-heading" style={{ fontWeight: 700, fontSize: '1rem', color: '#fff' }}>{t.name}</div>
              <div className="font-body" style={{ fontWeight: 300, fontSize: '0.75rem', marginTop: '0.25rem', color: 'rgba(255,255,255,0.38)' }}>{t.role}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
