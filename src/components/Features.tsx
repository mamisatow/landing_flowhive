import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import ChatWidget from './ChatWidget'

const rows = [
  {
    eyebrow: 'AGENDA INTELIGENTE',
    eyebrowColor: 'hsl(45, 93%, 50%)',
    title: 'Tu calendario, siempre lleno y sin choques de horarios.',
    text: 'Deja que tus clientes agenden su turno 24/7 a través de tu enlace personalizado.\nEl sistema actualiza tu disponibilidad en tiempo real, permitiéndote enfocarte en lo que mejor haces: cortar cabello, mientras FlowHive organiza tu día.',
    button: 'Ver Funciones del Calendario',
    media: '/mockup-calendario.png',
    mediaAlt: 'Mockup del calendario de FlowHive',
    reverse: false,
  },
  {
    eyebrow: 'CERO INASISTENCIAS',
    eyebrowColor: 'hsl(0, 72%, 51%)',
    title: 'Notificaciones y recordatorios automáticos.',
    text: 'Acaba con las sillas vacías. FlowHive se encarga de enviar recordatorios automáticos a tus clientes antes de su cita.\nSi alguien cancela, el espacio se libera al instante en tu perfil web para que otro cliente pueda tomarlo.',
    button: 'Descubrir Recordatorios',
    media: '/mockup-notificaciones.png',
    mediaAlt: 'Mockup de notificaciones de FlowHive',
    reverse: true,
  },
  {
    eyebrow: 'FINANZAS CLARAS',
    eyebrowColor: 'hsl(45, 93%, 50%)',
    title: 'Toma el control de tus ingresos diarios.',
    text: 'Conoce exactamente cuánto ganaste en el día, la semana o el mes. Visualiza qué servicios son los más rentables en un panel de métricas fácil de entender, sin necesidad de usar hojas de cálculo complejas.',
    button: 'Explorar Reportes',
    media: '/mockup-finanzas.png',
    mediaAlt: 'Mockup de gráficos de ganancias de FlowHive',
    reverse: false,
  },
]

export default function Features() {
  return (
    <section style={{ backgroundColor: 'hsl(221, 39%, 11%)', padding: '6rem 0' }} id="funciones">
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
            CARACTERÍSTICAS PRINCIPALES
          </span>
          <h2
            className="font-heading"
            style={{
              fontWeight: 700,
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              lineHeight: 0.95,
              letterSpacing: '-0.02em',
              color: 'hsl(0, 0%, 100%)',
              textAlign: 'center',
            }}
          >
            Todo lo que necesitas para escalar tu barbería.
          </h2>
        </motion.div>
      </div>

      {/* Rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
        {rows.map((row, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className={`container-wide feature-row ${row.reverse ? 'reverse' : ''}`}
          >
            {/* Content Side */}
            <div className="feature-content">
              <span
                className="font-body"
                style={{
                  display: 'block',
                  fontWeight: 600,
                  fontSize: '0.62rem',
                  letterSpacing: '0.28em',
                  textTransform: 'uppercase',
                  marginBottom: '0.75rem',
                  color: row.eyebrowColor,
                }}
              >
                {row.eyebrow}
              </span>
              <h3
                className="font-heading"
                style={{
                  fontWeight: 700,
                  fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                  lineHeight: 0.94,
                  color: 'hsl(0, 0%, 100%)',
                  marginBottom: 0,
                }}
              >
                {row.title}
              </h3>
              <div
                style={{
                  width: '2.5rem',
                  height: '2px',
                  backgroundColor: row.eyebrowColor,
                  margin: '1.25rem 0',
                }}
              />
              <p
                className="font-body"
                style={{
                  fontWeight: 300,
                  fontSize: 'clamp(0.875rem, 2vw, 1rem)',
                  lineHeight: 1.72,
                  color: 'rgba(255,255,255,0.58)',
                }}
              >
                {row.text.split('\n').map((line, j) => (
                  <span key={j}>
                    {line}
                    {j < row.text.split('\n').length - 1 && <br />}
                  </span>
                ))}
              </p>
              <a
                href="#"
                className="liquid-glass-strong font-body"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  borderRadius: '9999px',
                  padding: '0.625rem 1.25rem',
                  marginTop: '1.5rem',
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  color: 'white',
                  textDecoration: 'none',
                  transition: 'transform 0.3s',
                }}
              >
                {row.button}
                <ArrowUpRight style={{ width: '0.875rem', height: '0.875rem' }} />
              </a>
            </div>

            {/* Media Side */}
            <div className="feature-media">
              <div className="liquid-glass" style={{ borderRadius: '1.5rem', overflow: 'hidden' }}>
                <img
                  src={row.media}
                  alt={row.mediaAlt}
                  style={{ width: '100%', height: 'auto', objectFit: 'cover', display: 'block' }}
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Interactive Widget Demo ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8 }}
        style={{ marginTop: '5rem' }}
      >
        {/* Sub-header */}
        <div className="section-header" style={{ marginBottom: '3rem' }}>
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
            PRUÉBALO EN VIVO
          </span>
          <h2
            className="font-heading"
            style={{
              fontWeight: 700,
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              lineHeight: 1,
              letterSpacing: '-0.02em',
              color: '#fff',
              textAlign: 'center',
            }}
          >
            Así reservan tus clientes. Sin llamadas, sin esperas.
          </h2>
          <p
            className="font-body"
            style={{
              fontWeight: 300,
              fontSize: 'clamp(0.875rem, 2vw, 1rem)',
              lineHeight: 1.7,
              color: 'rgba(255,255,255,0.55)',
              marginTop: '1rem',
            }}
          >
            Interactúa con nuestro asistente virtual y descubre cómo tus clientes pueden reservar en segundos.
          </p>
        </div>

        {/* Widget row: text + phone */}
        <div className="container-wide feature-row reverse">
          <div className="feature-content">
            <span
              className="font-body"
              style={{
                display: 'block',
                fontWeight: 600,
                fontSize: '0.62rem',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                marginBottom: '0.75rem',
                color: 'hsl(45, 93%, 50%)',
              }}
            >
              WIDGET DE RESERVAS
            </span>
            <h3
              className="font-heading"
              style={{
                fontWeight: 700,
                fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                lineHeight: 0.94,
                color: '#fff',
                marginBottom: 0,
              }}
            >
              Un asistente que nunca duerme y siempre vende.
            </h3>
            <div
              style={{
                width: '2.5rem',
                height: '2px',
                backgroundColor: 'hsl(45, 93%, 50%)',
                margin: '1.25rem 0',
              }}
            />
            <p
              className="font-body"
              style={{
                fontWeight: 300,
                fontSize: 'clamp(0.875rem, 2vw, 1rem)',
                lineHeight: 1.72,
                color: 'rgba(255,255,255,0.58)',
              }}
            >
              Tus clientes eligen servicio, horario y confirman su cita en menos de 30 segundos. Todo automatizado, desde tu perfil web o un simple enlace en tus redes sociales.
              <br /><br />
              Sin descargar apps. Sin formularios aburridos. Solo tocar y reservar.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.75rem' }}>
              {['Flujo 100% guiado', 'Confirmación instantánea', 'Recordatorio automático'].map((tag) => (
                <span
                  key={tag}
                  className="font-body"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '9999px',
                    background: 'rgba(234, 179, 8, 0.08)',
                    border: '1px solid rgba(234, 179, 8, 0.2)',
                    color: 'hsl(45, 93%, 60%)',
                    fontSize: '0.72rem',
                    fontWeight: 500,
                  }}
                >
                  ✓ {tag}
                </span>
              ))}
            </div>
            <a
              href="#precios"
              className="liquid-glass-strong font-body"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                borderRadius: '9999px',
                padding: '0.625rem 1.25rem',
                marginTop: '1.5rem',
                fontWeight: 600,
                fontSize: '0.75rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: 'white',
                textDecoration: 'none',
                transition: 'transform 0.3s',
              }}
            >
              Empezar Gratis
              <ArrowUpRight style={{ width: '0.875rem', height: '0.875rem' }} />
            </a>
          </div>

          {/* Phone widget */}
          <div className="feature-media" style={{ display: 'flex', justifyContent: 'center' }}>
            <ChatWidget />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
