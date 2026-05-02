import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Menu, X, Users } from 'lucide-react'

const navLinks = [
  { label: 'Funciones', href: '#funciones' },
  { label: 'Precios', href: '#precios' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'FAQ', href: '#faq' },
]

interface NavbarProps {
  onAboutClick: () => void
}

export default function Navbar({ onAboutClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ position: 'fixed', top: '1rem', left: 0, right: 0, zIndex: 50, padding: '0 2rem' }}
      >
        <div
          className={scrolled ? 'liquid-glass-strong' : ''}
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.75rem 1.5rem',
            borderRadius: '9999px',
            transition: 'all 0.5s',
            background: scrolled ? undefined : 'transparent',
          }}
        >
          {/* Logo */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', textDecoration: 'none' }}>
            <img src="/logo-white.png" alt="FlowHive Logo" style={{ width: '2rem', height: '2rem', objectFit: 'contain' }} />
            <span className="font-heading" style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', color: 'white' }}>FlowHive</span>
          </a>

          {/* Desktop Nav Links */}
          <div className="liquid-glass" style={{ borderRadius: '9999px', padding: '0.375rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="font-body" style={{ fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.02em', padding: '0.5rem 1rem', borderRadius: '9999px', color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'color 0.2s' }}>
                {link.label}
              </a>
            ))}
            <button
              onClick={onAboutClick}
              className="font-body"
              style={{
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.02em',
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                color: 'rgba(255,255,255,0.6)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                transition: 'color 0.2s',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.375rem',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'hsl(45, 93%, 50%)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)' }}
            >
              <Users style={{ width: '0.8rem', height: '0.8rem' }} />
              Conócenos
            </button>
          </div>

          {/* CTA Button */}
          <a href="#precios" className="font-body" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', borderRadius: '9999px', padding: '0.5rem 1rem', fontWeight: 600, fontSize: '0.75rem', letterSpacing: '0.05em', textTransform: 'uppercase' as const, textDecoration: 'none', transition: 'all 0.3s', backgroundColor: '#fff', color: 'hsl(221, 39%, 11%)' }}>
            Empezar Gratis
            <ArrowUpRight style={{ width: '0.875rem', height: '0.875rem' }} />
          </a>

          {/* Mobile menu button */}
          <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" style={{ display: 'none', alignItems: 'center', justifyContent: 'center', width: '2.5rem', height: '2.5rem', borderRadius: '9999px', border: 'none', cursor: 'pointer', background: 'transparent' }} className="liquid-glass">
            {mobileOpen ? <X style={{ width: '1.25rem', height: '1.25rem', color: 'white' }} /> : <Menu style={{ width: '1.25rem', height: '1.25rem', color: 'white' }} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, zIndex: 40 }}>
            <div style={{ position: 'absolute', inset: 0, backgroundColor: 'hsl(221, 39%, 11%, 0.95)' }} onClick={() => setMobileOpen(false)} />
            <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} style={{ position: 'relative', zIndex: 10, padding: '6rem 2rem 0', display: 'flex', flexDirection: 'column' as const, alignItems: 'center', gap: '1rem' }}>
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)} className="font-body" style={{ fontSize: '1.125rem', fontWeight: 500, color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: 'color 0.2s' }}>
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => { setMobileOpen(false); onAboutClick(); }}
                className="font-body"
                style={{ fontSize: '1.125rem', fontWeight: 500, color: 'rgba(255,255,255,0.7)', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <Users style={{ width: '1rem', height: '1rem' }} />
                Conócenos
              </button>
              <a href="#precios" onClick={() => setMobileOpen(false)} className="font-body" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', borderRadius: '9999px', padding: '0.75rem 1.5rem', fontWeight: 600, fontSize: '0.875rem', letterSpacing: '0.05em', textTransform: 'uppercase' as const, textDecoration: 'none', marginTop: '1rem', backgroundColor: '#fff', color: 'hsl(221, 39%, 11%)' }}>
                Empezar Gratis
                <ArrowUpRight style={{ width: '1rem', height: '1rem' }} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
