import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/* ─── Types ─── */
interface Message {
  id: number
  from: 'bot' | 'user'
  text?: string
  card?: ConfirmationCard
}

interface ConfirmationCard {
  service: string
  price: string
  time: string
  name: string
}

type FlowStep =
  | 'initial'
  | 'show_prices'
  | 'pick_time_from_prices'
  | 'show_schedule'
  | 'pick_time_from_schedule'
  | 'pick_name'
  | 'done'

/* ─── Flow data ─── */
const SERVICES: Record<string, string> = {
  'Corte clásico': 'S/ 30',
  'Corte + barba': 'S/ 45',
  'Diseño premium': 'S/ 60',
}

const TIMES = ['3:30 PM', '5:00 PM', '6:30 PM']
const NAMES = ['Felipe H.', 'Carlos R.', 'Otro nombre']

/* ─── Component ─── */
export default function ChatWidget() {
  const [messages, setMessages] = useState<Message[]>([])
  const [options, setOptions] = useState<string[]>([])
  const [step, setStep] = useState<FlowStep>('initial')
  const [selectedService, setSelectedService] = useState('')
  const [selectedPrice, setSelectedPrice] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const msgId = useRef(0)
  const chatRef = useRef<HTMLDivElement>(null)

  const nextId = () => ++msgId.current

  /* Auto-scroll on new messages */
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' })
    }
  }, [messages, isTyping])

  /* Simulated bot reply with typing indicator */
  const botSay = (text: string, delay = 800): Promise<void> =>
    new Promise((resolve) => {
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setMessages((prev) => [...prev, { id: nextId(), from: 'bot', text }])
        resolve()
      }, delay)
    })

  const botCard = (card: ConfirmationCard, delay = 800): Promise<void> =>
    new Promise((resolve) => {
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setMessages((prev) => [...prev, { id: nextId(), from: 'bot', card }])
        resolve()
      }, delay)
    })

  const userSay = (text: string) => {
    setMessages((prev) => [...prev, { id: nextId(), from: 'user', text }])
  }

  const hasBooted = useRef(false)

  /* Boot */
  useEffect(() => {
    if (hasBooted.current) return
    hasBooted.current = true
    const boot = async () => {
      await botSay('¡Hola! ✌️ Soy el asistente virtual de FlowHive. ¿En qué te ayudo hoy?', 600)
      setOptions(['Ver horarios de hoy', '¿Cuánto cuesta?', 'Quiero reservar ya'])
    }
    boot()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* Handle option click */
  const handleOption = async (opt: string) => {
    userSay(opt)
    setOptions([])

    switch (step) {
      /* ── Initial menu ── */
      case 'initial': {
        if (opt === '¿Cuánto cuesta?') {
          await botSay(
            'Estos son nuestros servicios:\n💇 Corte clásico — S/ 30\n💇 Corte + barba — S/ 45\n✨ Diseño premium — S/ 60\n\n¿Te agendo alguno?',
            1000
          )
          setStep('show_prices')
          setOptions(['Corte clásico', 'Corte + barba', 'Diseño premium'])
        } else if (opt === 'Ver horarios de hoy') {
          await botSay(
            'Hoy tengo disponible con Sebastián:\n🕐 2:00 PM — 3:30 PM — 5:00 PM — 6:30 PM\n\n¿Cuál te funciona?',
            1000
          )
          setStep('show_schedule')
          setSelectedService('Corte clásico')
          setSelectedPrice('S/ 30')
          setOptions(TIMES)
        } else if (opt === 'Quiero reservar ya') {
          await botSay(
            'Estos son nuestros servicios:\n💇 Corte clásico — S/ 30\n💇 Corte + barba — S/ 45\n✨ Diseño premium — S/ 60\n\n¿Cuál te interesa?',
            1000
          )
          setStep('show_prices')
          setOptions(['Corte clásico', 'Corte + barba', 'Diseño premium'])
        }
        break
      }

      /* ── Picked a service from price list ── */
      case 'show_prices': {
        setSelectedService(opt)
        setSelectedPrice(SERVICES[opt] || 'S/ 30')
        await botSay(
          `Genial, ${opt}. Tengo estos turnos disponibles hoy:\n🕐 3:30 PM — 5:00 PM — 6:30 PM\n\n¿Cuál prefieres?`,
          1000
        )
        setStep('pick_time_from_prices')
        setOptions(TIMES)
        break
      }

      /* ── Picked a time (from prices flow) ── */
      case 'pick_time_from_prices': {
        setSelectedTime(opt)
        await botSay(`Perfecto, ${opt}. ¿A nombre de quién la agendo?`, 800)
        setStep('pick_name')
        setOptions(NAMES)
        break
      }

      /* ── Picked a time (from schedule flow) ── */
      case 'show_schedule': {
        setSelectedTime(opt)
        await botSay(`Perfecto, ${opt}. ¿A nombre de quién la agendo?`, 800)
        setStep('pick_name')
        setOptions(NAMES)
        break
      }

      /* ── Picked a name ── */
      case 'pick_name': {
        const name = opt === 'Otro nombre' ? 'Cliente' : opt
        await botSay('¡Reservado! 🎉 Te envío el detalle:', 800)
        await botCard(
          {
            service: selectedService,
            price: selectedPrice,
            time: selectedTime,
            name,
          },
          600
        )
        await botSay('Te mandaré un recordatorio 2 horas antes. ¡Nos vemos! 💈', 1000)
        setStep('done')
        setOptions(['🔄 Reiniciar demo'])
        break
      }

      /* ── Done — restart ── */
      case 'done': {
        setMessages([])
        setStep('initial')
        msgId.current = 0
        await botSay('¡Hola! ✌️ Soy el asistente virtual de FlowHive. ¿En qué te ayudo hoy?', 600)
        setOptions(['Ver horarios de hoy', '¿Cuánto cuesta?', 'Quiero reservar ya'])
        break
      }
    }
  }

  /* ── Render ── */
  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      {/* Phone frame */}
      <div
        style={{
          width: '100%',
          maxWidth: '380px',
          height: '680px',
          borderRadius: '2.5rem',
          background: 'linear-gradient(145deg, hsl(220, 30%, 12%), hsl(220, 35%, 8%))',
          border: '2px solid rgba(255,255,255,0.12)',
          boxShadow:
            '0 0 0 4px hsl(220, 30%, 6%), 0 25px 60px rgba(0,0,0,0.5), 0 0 80px rgba(234, 179, 8, 0.06)',
          display: 'flex',
          flexDirection: 'column' as const,
          overflow: 'hidden',
          position: 'relative' as const,
        }}
      >
        {/* Notch */}
        <div
          style={{
            position: 'absolute' as const,
            top: '0.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '120px',
            height: '26px',
            borderRadius: '9999px',
            background: 'hsl(220, 30%, 6%)',
            zIndex: 20,
          }}
        />

        {/* Header */}
        <div
          style={{
            padding: '2.75rem 1.25rem 0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            background: 'rgba(0,0,0,0.2)',
            flexShrink: 0,
          }}
        >
          {/* Avatar */}
          <div
            style={{
              width: '2.25rem',
              height: '2.25rem',
              borderRadius: '9999px',
              background: 'linear-gradient(135deg, hsl(45, 93%, 50%), hsl(35, 95%, 45%))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.9rem',
              fontWeight: 700,
              color: '#000',
              flexShrink: 0,
            }}
          >
            FH
          </div>
          <div style={{ flex: 1 }}>
            <div
              className="font-heading"
              style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff', lineHeight: 1.2 }}
            >
              Asistente FlowHive
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                marginTop: '0.1rem',
              }}
            >
              <div
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: '#22c55e',
                  boxShadow: '0 0 6px #22c55e',
                }}
              />
              <span className="font-body" style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)' }}>
                en línea
              </span>
            </div>
          </div>
        </div>

        {/* Chat area */}
        <div
          ref={chatRef}
          style={{
            flex: 1,
            overflowY: 'auto' as const,
            padding: '1rem 0.85rem',
            display: 'flex',
            flexDirection: 'column' as const,
            gap: '0.6rem',
          }}
        >
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                style={{
                  display: 'flex',
                  justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                {msg.text && (
                  <div
                    className="font-body"
                    style={{
                      maxWidth: '82%',
                      padding: '0.65rem 0.9rem',
                      borderRadius:
                        msg.from === 'user'
                          ? '1rem 1rem 0.25rem 1rem'
                          : '1rem 1rem 1rem 0.25rem',
                      background:
                        msg.from === 'user'
                          ? 'linear-gradient(135deg, hsl(45, 93%, 50%), hsl(38, 92%, 45%))'
                          : 'rgba(255,255,255,0.08)',
                      color: msg.from === 'user' ? '#000' : 'rgba(255,255,255,0.9)',
                      fontSize: '0.78rem',
                      lineHeight: 1.55,
                      fontWeight: msg.from === 'user' ? 500 : 400,
                      whiteSpace: 'pre-line' as const,
                    }}
                  >
                    {msg.text}
                  </div>
                )}
                {msg.card && (
                  <div
                    style={{
                      maxWidth: '85%',
                      borderRadius: '1rem',
                      overflow: 'hidden',
                      border: '1px solid rgba(234, 179, 8, 0.3)',
                    }}
                  >
                    {/* Card header */}
                    <div
                      style={{
                        background: 'linear-gradient(135deg, hsl(45, 93%, 50%), hsl(38, 92%, 42%))',
                        padding: '0.7rem 0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <span style={{ fontSize: '1rem' }}>✅</span>
                      <span
                        className="font-heading"
                        style={{ fontWeight: 700, fontSize: '0.75rem', color: '#000', letterSpacing: '0.03em' }}
                      >
                        RESERVA CONFIRMADA
                      </span>
                    </div>
                    {/* Card body */}
                    <div
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        padding: '0.85rem',
                        display: 'flex',
                        flexDirection: 'column' as const,
                        gap: '0.45rem',
                      }}
                    >
                      <CardRow label="Servicio" value={msg.card.service} />
                      <CardRow label="Precio" value={msg.card.price} />
                      <CardRow label="Hora" value={msg.card.time} />
                      <CardRow label="Cliente" value={msg.card.name} />
                      <div
                        style={{
                          marginTop: '0.3rem',
                          padding: '0.5rem 0.65rem',
                          borderRadius: '0.5rem',
                          background: 'rgba(34, 197, 94, 0.1)',
                          border: '1px solid rgba(34, 197, 94, 0.2)',
                        }}
                      >
                        <span
                          className="font-body"
                          style={{ fontSize: '0.68rem', color: 'rgba(34, 197, 94, 0.9)', lineHeight: 1.4 }}
                        >
                          📩 Recibirás confirmación por WhatsApp
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ display: 'flex', justifyContent: 'flex-start' }}
            >
              <div
                style={{
                  padding: '0.65rem 1rem',
                  borderRadius: '1rem 1rem 1rem 0.25rem',
                  background: 'rgba(255,255,255,0.08)',
                  display: 'flex',
                  gap: '0.3rem',
                  alignItems: 'center',
                }}
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.15 }}
                    style={{
                      width: '5px',
                      height: '5px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.4)',
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Options bar */}
        <div
          style={{
            padding: '0.65rem 0.85rem 1.25rem',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            background: 'rgba(0,0,0,0.15)',
            flexShrink: 0,
          }}
        >
          <AnimatePresence mode="wait">
            {options.length > 0 && (
              <motion.div
                key={options.join(',')}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.25 }}
                style={{ display: 'flex', flexWrap: 'wrap' as const, gap: '0.4rem', justifyContent: 'center' }}
              >
                {options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleOption(opt)}
                    className="font-body"
                    style={{
                      padding: '0.45rem 0.85rem',
                      borderRadius: '9999px',
                      border: '1px solid rgba(234, 179, 8, 0.4)',
                      background: 'rgba(234, 179, 8, 0.08)',
                      color: 'hsl(45, 93%, 60%)',
                      fontSize: '0.72rem',
                      fontWeight: 500,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      whiteSpace: 'nowrap' as const,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(234, 179, 8, 0.2)'
                      e.currentTarget.style.borderColor = 'rgba(234, 179, 8, 0.6)'
                      e.currentTarget.style.transform = 'translateY(-1px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(234, 179, 8, 0.08)'
                      e.currentTarget.style.borderColor = 'rgba(234, 179, 8, 0.4)'
                      e.currentTarget.style.transform = 'translateY(0)'
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

/* ── Small helper ── */
function CardRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span className="font-body" style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)' }}>
        {label}
      </span>
      <span className="font-body" style={{ fontSize: '0.75rem', fontWeight: 600, color: '#fff' }}>
        {value}
      </span>
    </div>
  )
}
