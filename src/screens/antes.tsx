import {
  IconCalendar,
  IconMessageChatbot,
  IconMoodSmile,
  IconPill,
  IconPlus,
  IconSend,
  IconYoga,
  type Icon,
} from '@tabler/icons-react'
import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import { Button, Card, Input } from '../components'

type Reply = {
  text: string
  /** Tarjeta debajo del mensaje: una clase, una toma o una cita. */
  card?: { icon: Icon; title: string; description: string }
}

type Message = Reply & { id: number; from: 'user' | 'assistant' }

// Respuestas de ejemplo: el asistente todavía no está conectado a ninguna IA.
const suggestions: { icon: Icon; text: string; reply: Reply }[] = [
  {
    icon: IconMoodSmile,
    text: 'Hoy no tengo energía',
    reply: {
      text: 'Gracias por contármelo. Si te apetece moverte un poco, esta clase es suave. Si el cansancio te dura varias semanas, coméntalo con tu médico.',
      card: {
        icon: IconYoga,
        title: 'Yoga suave',
        description: '15 min, online',
      },
    },
  },
  {
    icon: IconPill,
    text: '¿Qué medicación me toca hoy?',
    reply: {
      text: 'Hoy te queda una toma.',
      card: {
        icon: IconPill,
        title: 'Ibuprofeno',
        description: 'Próxima toma a las 16:00',
      },
    },
  },
  {
    icon: IconCalendar,
    text: '¿Cuándo es mi próxima cita?',
    reply: {
      text: 'Tu próxima cita es con el dentista.',
      card: {
        icon: IconCalendar,
        title: 'Revisión anual',
        description: '12 de enero, 10:30',
      },
    },
  },
]

const demoReply: Reply = {
  text: 'Gracias por contármelo. Esto es una muestra: todavía no puedo darte una respuesta real.',
}

export default function Antes() {
  const [messages, setMessages] = useState<Message[]>([])
  const [text, setText] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const endRef = useRef<HTMLDivElement>(null)

  // Deja a la vista el último mensaje.
  useEffect(() => {
    if (messages.length > 0) endRef.current?.scrollIntoView({ block: 'end' })
  }, [messages])

  function send(message: string, reply = demoReply) {
    const clean = message.trim()
    if (!clean) return
    setMessages((current) => [
      ...current,
      { id: current.length + 1, from: 'user', text: clean },
      { ...reply, id: current.length + 2, from: 'assistant' },
    ])
    setText('')
    inputRef.current?.focus()
  }

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    send(text)
  }

  function startOver() {
    setMessages([])
    setText('')
    inputRef.current?.focus()
  }

  return (
    <main className="mx-auto flex h-full max-w-2xl flex-col text-slate-800">
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-4 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
            <IconMessageChatbot size={22} aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-lg font-semibold text-slate-900">Asistente</h1>
            <p className="text-sm text-slate-600">Cuéntame cómo te sientes</p>
          </div>
        </div>
        {messages.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            iconStart={IconPlus}
            onClick={startOver}
          >
            Nueva conversación
          </Button>
        )}
      </header>

      <div
        role="log"
        aria-label="Conversación"
        tabIndex={0}
        className="min-h-0 flex-1 overflow-y-auto px-4 py-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700"
      >
        {messages.length === 0 ? (
          <div className="flex min-h-full items-center justify-center">
            <Card
              variant="subtle"
              size="md"
              iconStart={IconMessageChatbot}
              title="Todavía no hay mensajes"
              description="Puedes contarme cómo te encuentras, preguntarme por tu medicación o por tus próximas citas."
              className="max-w-md"
            >
              <p className="text-sm font-medium">Prueba con:</p>
              <div className="flex flex-col items-start gap-2">
                {suggestions.map(({ icon, text: suggestion, reply }) => (
                  <Button
                    key={suggestion}
                    variant="secondary"
                    iconStart={icon}
                    onClick={() => send(suggestion, reply)}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </Card>
          </div>
        ) : (
          <ol className="flex flex-col gap-4">
            {messages.map(({ id, from, text: body, card }) => (
              <li
                key={id}
                className={`flex max-w-[85%] flex-col gap-2 ${from === 'user' ? 'self-end' : 'self-start'}`}
              >
                <Card
                  variant={from === 'user' ? 'subtle' : 'outlined'}
                  size="sm"
                >
                  <p className="wrap-anywhere">
                    <span className="sr-only">
                      {from === 'user' ? 'Tú: ' : 'Asistente: '}
                    </span>
                    {body}
                  </p>
                </Card>
                {card && (
                  <Card
                    variant="elevated"
                    size="sm"
                    iconStart={card.icon}
                    title={card.title}
                    description={card.description}
                  />
                )}
              </li>
            ))}
          </ol>
        )}
        <div ref={endRef} className="scroll-mb-4" />
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex shrink-0 items-end gap-2 border-t border-slate-200 p-4"
      >
        <Input
          ref={inputRef}
          label="Tu mensaje"
          placeholder="Escribe cómo te sientes"
          autoComplete="off"
          size="lg"
          className="min-w-0 flex-1"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <Button type="submit" size="lg" iconStart={IconSend} disabled={!text.trim()}>
          Enviar
        </Button>
      </form>
    </main>
  )
}
