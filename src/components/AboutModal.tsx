import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Code2, Rocket, GraduationCap, Target, Sparkles, Eye } from 'lucide-react'

interface AboutModalProps {
  isOpen: boolean
  onClose: () => void
}

const founders = [
  {
    name: 'Elias Josue Sosa Zapata',
    role: 'Co-Founder & CEO',
    background: 'Ingeniero de Sistemas',
    description:
      'Especialista en arquitectura de sistemas y experiencia de usuario. Impulsa la visión del producto para asegurar que cada interacción en Flowhive sea rápida, intuitiva y genere valor real para el cliente.',
    icon: Code2,
    accentColor: 'hsl(45, 93%, 50%)',
    accentGlow: 'rgba(234, 179, 8, 0.15)',
    gradient: 'linear-gradient(135deg, hsl(45, 93%, 50%) 0%, hsl(30, 90%, 48%) 100%)',
  },
  {
    name: 'Luis Angel Portocarrero Lopez',
    role: 'Co-Founder & CEO',
    background: 'Ingeniero de Sistemas',
    description:
      'Experto en lógica de negocios y optimización de procesos. Su enfoque garantiza que la infraestructura de Flowhive sea segura, escalable y capaz de automatizar las tareas más pesadas del día a día.',
    icon: Rocket,
    accentColor: 'hsl(200, 85%, 55%)',
    accentGlow: 'rgba(59, 130, 246, 0.15)',
    gradient: 'linear-gradient(135deg, hsl(200, 85%, 55%) 0%, hsl(220, 70%, 50%) 100%)',
  },
] as const

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const modalVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring' as const, damping: 30, stiffness: 280, delay: 0.05 },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 20,
    transition: { duration: 0.2, ease: 'easeIn' as const },
  },
}

const staggerParent = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  },
}

export default function AboutModal({ isOpen, onClose }: AboutModalProps) {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="about-overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          transition={{ duration: 0.3 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
          }}
        >
          {/* Modal Panel */}
          <motion.div
            key="about-modal"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="about-modal-panel"
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '960px',
              maxHeight: '92vh',
              overflowY: 'auto' as const,
              borderRadius: '1.25rem',
              background: 'linear-gradient(170deg, hsl(221, 39%, 14%) 0%, hsl(221, 42%, 9%) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow:
                '0 32px 80px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
            }}
          >
            {/* Top accent bar */}
            <div
              style={{
                height: '3px',
                borderRadius: '1.25rem 1.25rem 0 0',
                background: 'linear-gradient(90deg, hsl(45, 93%, 50%), hsl(200, 85%, 55%), transparent)',
                opacity: 0.6,
              }}
            />

            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Cerrar modal"
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '2.25rem',
                height: '2.25rem',
                borderRadius: '0.5rem',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                background: 'rgba(255, 255, 255, 0.04)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                color: 'rgba(255, 255, 255, 0.4)',
                zIndex: 10,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'
                e.currentTarget.style.color = 'white'
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)'
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.4)'
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <X style={{ width: '1rem', height: '1rem' }} />
            </button>

            {/* Inner content */}
            <div style={{ padding: 'clamp(1.5rem, 4vw, 3rem)' }}>
              {/* Header */}
              <motion.div
                variants={staggerParent}
                initial="hidden"
                animate="visible"
                style={{ marginBottom: '2.5rem' }}
              >
                <motion.div variants={fadeUp} style={{ marginBottom: '0.75rem' }}>
                  <span
                    className="font-body"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase' as const,
                      color: 'hsl(45, 93%, 50%)',
                      padding: '0.35rem 0.85rem',
                      borderRadius: '9999px',
                      background: 'rgba(234, 179, 8, 0.08)',
                      border: '1px solid rgba(234, 179, 8, 0.15)',
                    }}
                  >
                    <Sparkles style={{ width: '0.75rem', height: '0.75rem' }} />
                    Sobre FlowHive
                  </span>
                </motion.div>

                <motion.h2
                  variants={fadeUp}
                  className="font-heading"
                  style={{
                    fontSize: 'clamp(1.6rem, 4vw, 2.5rem)',
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    lineHeight: 1.1,
                    color: '#fff',
                    maxWidth: '600px',
                  }}
                >
                  El motor tecnológico detrás de tu{' '}
                  <span
                    style={{
                      background: 'linear-gradient(135deg, hsl(45, 93%, 50%), hsl(35, 95%, 55%))',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    crecimiento
                  </span>
                </motion.h2>
              </motion.div>

              {/* Two-column grid */}
              <motion.div
                variants={staggerParent}
                initial="hidden"
                animate="visible"
                className="about-modal-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr',
                  gap: '2.5rem',
                }}
              >
                {/* ═══════════ LEFT COLUMN: Story, Mission, Vision ═══════════ */}
                <motion.div variants={fadeUp} style={{ display: 'flex', flexDirection: 'column' as const, gap: '1.75rem' }}>
                  {/* Our Story */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                      <div
                        style={{
                          width: '1.75rem',
                          height: '1.75rem',
                          borderRadius: '0.4rem',
                          background: 'rgba(234, 179, 8, 0.1)',
                          border: '1px solid rgba(234, 179, 8, 0.15)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Sparkles style={{ width: '0.85rem', height: '0.85rem', color: 'hsl(45, 93%, 50%)' }} />
                      </div>
                      <h3
                        className="font-heading"
                        style={{
                          fontSize: '0.95rem',
                          fontWeight: 700,
                          color: '#fff',
                          letterSpacing: '-0.01em',
                        }}
                      >
                        Nuestra Historia
                      </h3>
                    </div>
                    <p
                      className="font-body"
                      style={{
                        fontSize: '0.875rem',
                        lineHeight: 1.75,
                        color: 'rgba(255, 255, 255, 0.55)',
                        fontWeight: 400,
                      }}
                    >
                      Flowhive nace de la visión de dos ingenieros de sistemas que identificaron un problema
                      crítico: los negocios locales y barberías perdían horas valiosas gestionando citas por
                      WhatsApp y papel. Decidimos aplicar principios de{' '}
                      <strong style={{ color: 'rgba(255, 255, 255, 0.8)', fontWeight: 500 }}>
                        ingeniería de software moderna
                      </strong>{' '}
                      para crear una solución robusta, automatizada y, sobre todo, fácil de usar.
                    </p>
                  </div>

                  {/* Mission */}
                  <div
                    style={{
                      borderRadius: '0.875rem',
                      padding: '1.25rem',
                      background: 'rgba(234, 179, 8, 0.04)',
                      border: '1px solid rgba(234, 179, 8, 0.1)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.625rem' }}>
                      <Target style={{ width: '0.9rem', height: '0.9rem', color: 'hsl(45, 93%, 50%)' }} />
                      <h3
                        className="font-heading"
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase' as const,
                          color: 'hsl(45, 93%, 50%)',
                        }}
                      >
                        Misión
                      </h3>
                    </div>
                    <p
                      className="font-body"
                      style={{
                        fontSize: '0.85rem',
                        lineHeight: 1.7,
                        color: 'rgba(255, 255, 255, 0.6)',
                        fontWeight: 400,
                      }}
                    >
                      Empoderar a los emprendedores mediante tecnología de punta. Transformamos la complejidad
                      de administrar un negocio en una experiencia fluida, con interfaces amigables y una
                      estructura de costos que realmente entiende y se adapta a la realidad del mercado.
                    </p>
                  </div>

                  {/* Vision */}
                  <div
                    style={{
                      borderRadius: '0.875rem',
                      padding: '1.25rem',
                      background: 'rgba(59, 130, 246, 0.04)',
                      border: '1px solid rgba(59, 130, 246, 0.1)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.625rem' }}>
                      <Eye style={{ width: '0.9rem', height: '0.9rem', color: 'hsl(200, 85%, 55%)' }} />
                      <h3
                        className="font-heading"
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase' as const,
                          color: 'hsl(200, 85%, 55%)',
                        }}
                      >
                        Visión
                      </h3>
                    </div>
                    <p
                      className="font-body"
                      style={{
                        fontSize: '0.85rem',
                        lineHeight: 1.7,
                        color: 'rgba(255, 255, 255, 0.6)',
                        fontWeight: 400,
                      }}
                    >
                      Convertirnos en el estándar tecnológico para la gestión de barberías y negocios
                      estéticos, construyendo un ecosistema digital que permita a los dueños enfocarse en lo
                      que mejor hacen:{' '}
                      <strong style={{ color: 'rgba(255, 255, 255, 0.85)', fontWeight: 500 }}>su arte.</strong>
                    </p>
                  </div>
                </motion.div>

                {/* ═══════════ RIGHT COLUMN: Founders ═══════════ */}
                <motion.div variants={fadeUp}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                    <div
                      style={{
                        width: '1.75rem',
                        height: '1.75rem',
                        borderRadius: '0.4rem',
                        background: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <GraduationCap style={{ width: '0.85rem', height: '0.85rem', color: 'rgba(255,255,255,0.5)' }} />
                    </div>
                    <h3
                      className="font-heading"
                      style={{
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        color: '#fff',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      Liderazgo Técnico y Estratégico
                    </h3>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '1rem' }}>
                    {founders.map((founder) => {
                      const Icon = founder.icon
                      return (
                        <motion.div
                          key={founder.name}
                          whileHover={{ y: -2, transition: { duration: 0.2 } }}
                          style={{
                            borderRadius: '1rem',
                            padding: '1.5rem',
                            background: 'rgba(255, 255, 255, 0.025)',
                            border: '1px solid rgba(255, 255, 255, 0.07)',
                            transition: 'all 0.3s ease',
                            cursor: 'default',
                          }}
                          onMouseEnter={(e) => {
                            const el = e.currentTarget as HTMLDivElement
                            el.style.borderColor = 'rgba(255, 255, 255, 0.15)'
                            el.style.background = 'rgba(255, 255, 255, 0.04)'
                            el.style.boxShadow = `0 8px 32px ${founder.accentGlow}`
                          }}
                          onMouseLeave={(e) => {
                            const el = e.currentTarget as HTMLDivElement
                            el.style.borderColor = 'rgba(255, 255, 255, 0.07)'
                            el.style.background = 'rgba(255, 255, 255, 0.025)'
                            el.style.boxShadow = 'none'
                          }}
                        >
                          {/* Top row: Avatar + Name + Role */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                            {/* Avatar */}
                            <div
                              style={{
                                width: '3.5rem',
                                height: '3.5rem',
                                borderRadius: '0.875rem',
                                background: founder.gradient,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                boxShadow: `0 6px 20px ${founder.accentGlow}`,
                              }}
                            >
                              <Icon style={{ width: '1.4rem', height: '1.4rem', color: 'white' }} />
                            </div>

                            <div style={{ minWidth: 0 }}>
                              <h4
                                className="font-heading"
                                style={{
                                  fontSize: '1rem',
                                  fontWeight: 700,
                                  color: '#fff',
                                  lineHeight: 1.3,
                                  letterSpacing: '-0.01em',
                                }}
                              >
                                {founder.name}
                              </h4>
                              <span
                                className="font-body"
                                style={{
                                  fontSize: '0.75rem',
                                  fontWeight: 600,
                                  color: founder.accentColor,
                                  letterSpacing: '0.02em',
                                }}
                              >
                                {founder.role}
                              </span>
                            </div>
                          </div>

                          {/* Background tag */}
                          <div
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.4rem',
                              padding: '0.3rem 0.75rem',
                              borderRadius: '9999px',
                              background: 'rgba(255, 255, 255, 0.05)',
                              border: '1px solid rgba(255, 255, 255, 0.06)',
                              marginBottom: '0.875rem',
                            }}
                          >
                            <GraduationCap
                              style={{ width: '0.7rem', height: '0.7rem', color: 'rgba(255, 255, 255, 0.45)' }}
                            />
                            <span
                              className="font-body"
                              style={{
                                fontSize: '0.7rem',
                                color: 'rgba(255, 255, 255, 0.45)',
                                fontWeight: 500,
                              }}
                            >
                              {founder.background}
                            </span>
                          </div>

                          {/* Description */}
                          <p
                            className="font-body"
                            style={{
                              fontSize: '0.82rem',
                              lineHeight: 1.7,
                              color: 'rgba(255, 255, 255, 0.5)',
                              fontWeight: 400,
                            }}
                          >
                            {founder.description}
                          </p>
                        </motion.div>
                      )
                    })}
                  </div>
                </motion.div>
              </motion.div>

              {/* Bottom bar */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                style={{
                  marginTop: '2.5rem',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap' as const,
                  gap: '0.75rem',
                }}
              >
                <p
                  className="font-body"
                  style={{
                    fontSize: '0.75rem',
                    color: 'rgba(255, 255, 255, 0.25)',
                    fontWeight: 400,
                  }}
                >
                  Hecho con{' '}
                  <span style={{ color: 'hsl(0, 72%, 51%)' }}>♥</span> por dos ingenieros apasionados
                </p>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <div
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '9999px',
                      background: 'hsl(140, 70%, 45%)',
                      boxShadow: '0 0 6px hsl(140, 70%, 45%, 0.5)',
                    }}
                  />
                  <span
                    className="font-body"
                    style={{ fontSize: '0.7rem', color: 'rgba(255, 255, 255, 0.3)', fontWeight: 500 }}
                  >
                    Construyendo el futuro
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
