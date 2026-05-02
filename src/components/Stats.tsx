import { useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'

/* ─── Data ─── */
const stats = [
  { value: '+10h', label: 'Ahorradas a la semana' },
  { value: '0%', label: 'Citas perdidas o duplicadas' },
  { value: '-40%', label: 'Reducción de inasistencias' },
  { value: '24/7', label: 'Recepción de reservas' },
]

/* ─── Component ─── */
export default function Stats() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  /* 3D Tilt handler — maps mouse position over the card to subtle rotation */
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width      // 0 → 1
    const y = (e.clientY - rect.top) / rect.height       // 0 → 1
    const maxTilt = 6 // degrees
    setTilt({
      rotateX: (0.5 - y) * maxTilt,   // tilt up/down
      rotateY: (x - 0.5) * maxTilt,   // tilt left/right
    })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0 })
  }, [])

  return (
    <section
      style={{
        backgroundColor: 'hsl(215, 28%, 17%)',
        padding: '6rem 0',
        position: 'relative',
        overflow: 'hidden',
        perspective: '1200px', // enables 3D child transforms
      }}
    >
      {/* Header */}
      <div className="section-header" style={{ position: 'relative', zIndex: 10 }}>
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
            EL IMPACTO DE FLOWHIVE
          </span>
        </motion.div>
      </div>

      {/* Stats Card — 3D Tilt Container */}
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}
        className="container-medium liquid-glass"
        style={{
          borderRadius: '1.5rem',
          padding: '2.5rem 4rem',
          position: 'relative',
          zIndex: 10,
          transformStyle: 'preserve-3d' as const,
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: 'transform 0.15s ease-out',
          willChange: 'transform',
        }}
      >
        {/* Animated spotlight that follows the tilt */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            background: `radial-gradient(
              600px circle at ${50 + tilt.rotateY * 6}% ${50 - tilt.rotateX * 6}%,
              rgba(234, 179, 8, 0.06),
              transparent 60%
            )`,
            pointerEvents: 'none',
            transition: 'background 0.15s ease-out',
          }}
        />

        <div className="grid-stats">
          {stats.map((stat, i) => {
            const isHovered = hoveredIdx === i
            const isGold = i === 0

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.65,
                  delay: i * 0.1,
                  ease: [0.25, 0.1, 0.25, 1] as const,
                }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  textAlign: 'center',
                  padding: '1.5rem 1rem',
                  borderRadius: '1rem',
                  cursor: 'default',
                  transition: 'all 0.35s cubic-bezier(0.25, 0.1, 0.25, 1)',
                  background: isHovered ? 'rgba(255,255,255,0.04)' : 'transparent',
                  transform: isHovered ? 'translateY(-4px) scale(1.02)' : 'translateY(0) scale(1)',
                }}
              >
                {/* Stat value — glow on hover */}
                <div
                  className="font-heading"
                  style={{
                    fontWeight: 700,
                    fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                    color: isGold
                      ? isHovered
                        ? 'hsl(45, 100%, 60%)'
                        : 'hsl(45, 93%, 50%)'
                      : isHovered
                        ? 'hsl(0, 0%, 100%)'
                        : 'hsl(0, 0%, 100%)',
                    textShadow: isHovered
                      ? isGold
                        ? '0 0 20px rgba(234, 179, 8, 0.5), 0 0 40px rgba(234, 179, 8, 0.25)'
                        : '0 0 20px rgba(255, 255, 255, 0.3), 0 0 40px rgba(255, 255, 255, 0.12)'
                      : 'none',
                    transition: 'all 0.35s cubic-bezier(0.25, 0.1, 0.25, 1)',
                  }}
                >
                  {stat.value}
                </div>

                {/* Label */}
                <div
                  className="font-body"
                  style={{
                    fontWeight: 300,
                    fontSize: '0.75rem',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    marginTop: '0.5rem',
                    color: isHovered ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.40)',
                    transition: 'color 0.35s ease',
                  }}
                >
                  {stat.label}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
