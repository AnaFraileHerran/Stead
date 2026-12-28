import {
  IconMessageCircle,
  IconPlus,
  IconSend,
  IconYoga,
} from '@tabler/icons-react'
import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import { Button, Card, Input } from '../components'

type Message = {
  id: number
  from: 'user' | 'assistant'
  text: string
  /** Clase recomendada, debajo del mensaje. */
  lesson?: { title: string; description: string }
}

// Conversación de ejemplo: el asistente todavía no está conectado a ninguna IA.
const exampleMessages: Message[] = [
  {
    id: 1,
    from: 'user',
    text: 'Hoy he dormido mal y tengo el cuello muy tenso.',
  },
  {
    id: 2,
    from: 'assistant',
    text: 'Vaya, siento que hayas pasado mala noche. ¿Notas solo tensión o también te duele al girar la cabeza?',
  },
  { id: 3, from: 'user', text: 'Solo tensión, de pasar el día en la silla.' },
  {
    id: 4,
    from: 'assistant',
    text: 'Entonces puede venirte bien moverte con suavidad. Te propongo esta clase. Si aparece dolor fuerte, hormigueo o pérdida de fuerza en el brazo, para y consulta con tu médico.',
    lesson: { title: 'Yoga suave para el cuello', description: '15 min, online' },
  },
]

const suggestions = ['He dormido mal', 'Tengo estrés', 'Quiero moverme más']

const demoReply =
  'Gracias por contármelo. Esto es una muestra: todavía no puedo darte una respuesta real.'

export default function Antes() {
  const [messages, setMessages] = useState(exampleMessages)
  const [text, setText] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const endRef = useRef<HTMLDivElement>(null)

  // Deja a la vista el último mensaje.
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [messages])

  function send(message: string) {
    const clean = message.trim()
    if (!clean) return
    setMessages((current) => [
      ...current,
      { id: current.length + 1, from: 'user', text: clean },
      { id: current.length + 2, from: 'assistant', text: demoReply },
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
      <header className="flex shrink-0 items-center justify-between gap-3 px-4 py-3">
        <h1 className="text-xl font-semibold text-slate-900">Asistente</h1>
        {messages.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            iconLeft={IconPlus}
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
          <div className="flex min-h-full flex-col items-center justify-center gap-4 text-center">
            <IconMessageCircle
              size={40}
              aria-hidden="true"
              className="text-teal-700"
            />
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                ¿Cómo te sientes hoy?
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Cuéntamelo con tus palabras o empieza por aquí.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {suggestions.map((suggestion) => (
                <Button
                  key={suggestion}
                  variant="secondary"
                  onClick={() => send(suggestion)}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <ol className="flex flex-col gap-4">
            {messages.map(({ id, from, text: body, lesson }) => (
              <li
                key={id}
                className={`flex max-w-[85%] flex-col gap-2 ${from === 'user' ? 'self-end' : 'self-start'}`}
              >
                <Card
                  variant={from === 'user' ? 'subtle' : 'outlined'}
                  padding="sm"
                >
                  <p className="wrap-anywhere">
                    <span className="sr-only">
                      {from === 'user' ? 'Tú: ' : 'Asistente: '}
                    </span>
                    {body}
                  </p>
                </Card>
                {lesson && (
                  <Card
                    variant="elevated"
                    padding="sm"
                    icon={IconYoga}
                    title={lesson.title}
                    description={lesson.description}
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
        <Button type="submit" size="lg" iconLeft={IconSend} disabled={!text.trim()}>
          Enviar
        </Button>
      </form>
    </main>
  )
}
