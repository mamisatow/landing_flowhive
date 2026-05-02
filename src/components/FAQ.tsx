import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  { question: '¿Es difícil de configurar si no sé mucho de tecnología?', answer: 'Para nada. FlowHive está diseñado para ser súper intuitivo. Puedes configurar tu perfil, tus precios y tus horarios en menos de 10 minutos desde tu celular o computadora.' },
  { question: '¿Mis clientes tienen que descargar alguna aplicación para reservar?', answer: 'Cero aplicaciones. Tus clientes solo hacen clic en tu enlace web (que puedes poner en tu perfil de Instagram o enviar por WhatsApp) y reservan directamente desde su navegador web en segundos.' },
  { question: '¿Qué pasa si un cliente cancela su cita a último momento?', answer: 'Si un cliente cancela desde su confirmación, el sistema libera ese horario automáticamente en tu calendario público para que otra persona pueda tomar el turno al instante, evitando que pierdas dinero.' },
  { question: '¿Hay algún contrato de permanencia o costo de instalación?', answer: 'No, no hay contratos, cobros por instalación ni letras pequeñas. Pagas mes a mes (o anual) y puedes cancelar, pausar o cambiar tu plan en cualquier momento desde tu panel de control.' },
  { question: '¿Qué pasa si ya tengo reservas anotadas en mi libreta?', answer: 'Puedes bloquear fácilmente esos horarios manualmente en el calendario de FlowHive para que no se crucen con las nuevas reservas digitales. La transición es súper sencilla.' },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section style={{ backgroundColor: 'hsl(215, 28%, 17%)', padding: '6rem 0' }} id="faq">
      <div className="section-header">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
          <span className="liquid-glass font-body" style={{ display: 'inline-block', borderRadius: '9999px', padding: '0.375rem 1rem', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase' as const, marginBottom: '1.5rem', color: 'rgba(255,255,255,0.6)' }}>
            PREGUNTAS FRECUENTES
          </span>
          <h2 className="font-heading" style={{ fontWeight: 700, fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 0.95, letterSpacing: '-0.02em', color: '#fff', textAlign: 'center' as const }}>
            Todo lo que necesitas saber antes de empezar.
          </h2>
        </motion.div>
      </div>

      <div className="container-narrow" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, delay: i * 0.05 }} className="liquid-glass" style={{ borderRadius: '1rem', overflow: 'hidden' }}>
              <button onClick={() => setOpenIndex(isOpen ? null : i)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', padding: '1.5rem', cursor: 'pointer', textAlign: 'left' as const, background: 'none', border: 'none' }}>
                <span className="font-body" style={{ fontWeight: 500, fontSize: 'clamp(0.875rem, 2vw, 1rem)', color: '#fff' }}>{faq.question}</span>
                <ChevronDown style={{ width: '1.25rem', height: '1.25rem', flexShrink: 0, marginLeft: '1rem', color: 'rgba(255,255,255,0.4)', transition: 'transform 0.3s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} style={{ overflow: 'hidden' }}>
                    <p className="font-body" style={{ padding: '0 1.5rem 1.5rem', fontWeight: 300, fontSize: '0.875rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.6)' }}>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
