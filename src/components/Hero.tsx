import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const lineVariants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  visible: (i: number) => ({
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
}

const headingLines = [
  'El software que los barberos',
  'necesitan para llenar su agenda',
  'y multiplicar sus ingresos.',
]

export default function Hero() {
  return (
    <section id="hero" style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column' as const, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      {/* Background Image + Overlay */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1920&q=80" alt="Barbería profesional" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(17, 24, 39, 0.80)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '300px', background: 'linear-gradient(to bottom, transparent, hsl(221, 39%, 11%))' }} />
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center' as const, padding: '8rem 1.5rem 5rem', maxWidth: '900px', margin: '0 auto' }}>
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', borderRadius: '9999px', padding: '0.25rem' }} className="liquid-glass" >
          <span className="font-body" style={{ borderRadius: '9999px', padding: '0.25rem 0.75rem', fontSize: '0.75rem', fontWeight: 600, backgroundColor: '#fff', color: 'hsl(221, 39%, 11%)' }}>NUEVO</span>
          <span className="font-body" style={{ fontSize: '0.75rem', fontWeight: 500, paddingRight: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>La gestión de tu negocio, en piloto automático</span>
        </motion.div>

        {/* Heading */}
        <div style={{ marginBottom: '1.5rem' }}>
          {headingLines.map((line, i) => (
            <motion.div key={i} custom={i} initial="hidden" animate="visible" variants={lineVariants}>
              <h1 className="font-heading" style={{ fontWeight: 700, fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1.05, letterSpacing: '-0.03em', color: '#fff' }}>{line}</h1>
            </motion.div>
          ))}
        </div>

        {/* Subtext */}
        <motion.p initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.8, duration: 0.6 }} className="font-body" style={{ fontWeight: 300, fontSize: 'clamp(1rem, 2vw, 1.125rem)', lineHeight: 1.7, maxWidth: '560px', margin: '0 auto 2.5rem', color: 'rgba(255,255,255,0.58)' }}>
          Olvídate del papel, de los mensajes perdidos por WhatsApp y de las inasistencias. Controla tus reservas, clientes y finanzas desde un solo panel.
        </motion.p>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.6 }} style={{ display: 'flex', flexWrap: 'wrap' as const, alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
          <a href="#precios" className="font-body" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', borderRadius: '9999px', padding: '0.875rem 1.5rem', fontWeight: 600, fontSize: '0.875rem', letterSpacing: '0.05em', textTransform: 'uppercase' as const, textDecoration: 'none', transition: 'all 0.3s', backgroundColor: '#fff', color: 'hsl(221, 39%, 11%)' }}>
            Empezar Gratis
            <ArrowUpRight style={{ width: '1rem', height: '1rem' }} />
          </a>
          <a href="#demo" className="liquid-glass-strong font-body" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', borderRadius: '9999px', padding: '0.875rem 1.5rem', fontWeight: 600, fontSize: '0.875rem', letterSpacing: '0.05em', textTransform: 'uppercase' as const, color: 'white', textDecoration: 'none', transition: 'all 0.3s' }}>
            Ver Demo en Video
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column' as const, alignItems: 'center', gap: '0.75rem' }}>
        <span className="font-body" style={{ textTransform: 'uppercase' as const, letterSpacing: '0.25em', fontSize: '0.58rem', color: 'rgba(255,255,255,0.28)' }}>Scroll</span>
        <div style={{ width: '1px', height: '2rem', overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.08)' }}>
          <div style={{ width: '100%', height: '100%', backgroundColor: 'rgba(255,255,255,0.5)', animation: 'scroll-line 1.5s infinite' }} />
        </div>
      </motion.div>
    </section>
  )
}
