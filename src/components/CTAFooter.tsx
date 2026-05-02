import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

interface CTAFooterProps {
  onAboutClick: () => void
}

export default function CTAFooter({ onAboutClick }: CTAFooterProps) {
  return (
    <>
      <section style={{ backgroundColor: 'hsl(221, 39%, 11%)', paddingTop: '6rem', paddingBottom: 0, textAlign: 'center' as const, position: 'relative' as const, overflow: 'hidden' }}>
        {/* Decorative blob */}
        <div style={{ position: 'absolute' as const, left: '50%', transform: 'translateX(-50%)', top: 0, width: '500px', height: '280px', borderRadius: '9999px', background: 'radial-gradient(ellipse, hsl(45, 93%, 50%) 0%, transparent 70%)', opacity: 0.07, filter: 'blur(70px)' }} />

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8 }} style={{ position: 'relative' as const, zIndex: 10, padding: '0 1.5rem' }}>
          <span className="font-body" style={{ fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase' as const, marginBottom: '1.25rem', display: 'inline-block', fontSize: '0.65rem', color: 'hsl(45, 93%, 50%)' }}>
            ESTÁS A UN CLIC DE DISTANCIA
          </span>

          <h2 className="font-heading" style={{ fontWeight: 700, maxWidth: '900px', margin: '0 auto', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1.05, letterSpacing: '-0.03em', color: '#fff' }}>
            Deja de perder tiempo en WhatsApp<br />y empieza a llenar tu agenda hoy mismo.
          </h2>

          <p className="font-body" style={{ fontWeight: 300, fontSize: '1rem', maxWidth: '380px', margin: '1.25rem auto 2.5rem', color: 'rgba(255,255,255,0.5)' }}>
            Únete a los barberos que ya están escalando su negocio con FlowHive. No requiere tarjeta de crédito para empezar la prueba gratuita.
          </p>

          <div style={{ display: 'inline-flex', gap: '0.75rem', flexWrap: 'wrap' as const, justifyContent: 'center' }}>
            <a href="#precios" className="font-body" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', borderRadius: '9999px', padding: '1rem 2rem', fontWeight: 600, fontSize: '0.875rem', letterSpacing: '0.05em', textTransform: 'uppercase' as const, textDecoration: 'none', transition: 'all 0.3s', backgroundColor: '#fff', color: 'hsl(221, 39%, 11%)' }}>
              Prueba FlowHive Gratis
              <ArrowUpRight style={{ width: '1rem', height: '1rem' }} />
            </a>
            <a href="#precios" className="liquid-glass-strong font-body" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', borderRadius: '9999px', padding: '1rem 2rem', fontWeight: 600, fontSize: '0.875rem', letterSpacing: '0.05em', textTransform: 'uppercase' as const, color: 'white', textDecoration: 'none', transition: 'all 0.3s' }}>
              Ver Precios
            </a>
          </div>
        </motion.div>

        {/* Footer Bar */}
        <div style={{ padding: '1.75rem 2rem', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexWrap: 'wrap' as const, justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '5rem auto 0' }}>
          <span className="font-body" style={{ fontSize: '0.75rem', letterSpacing: '0.02em', color: 'rgba(255,255,255,0.28)' }}>
            © 2026 FlowHive. Todos los derechos reservados.
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <button onClick={onAboutClick} className="font-body" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.28)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.color = 'hsl(45, 93%, 50%)' }} onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.28)' }}>Sobre Nosotros</button>
            <span className="font-body" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.28)' }}> · </span>
            <a href="#" className="font-body" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.28)', textDecoration: 'none' }}>Términos de Servicio</a>
            <span className="font-body" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.28)' }}> · </span>
            <a href="#" className="font-body" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.28)', textDecoration: 'none' }}>Política de Privacidad</a>
            <span className="font-body" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.28)' }}> · </span>
            <a href="#" className="font-body" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.28)', textDecoration: 'none' }}>Contacto</a>
          </div>
        </div>
      </section>
    </>
  )
}
