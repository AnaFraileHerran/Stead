import { IconPill } from '@tabler/icons-react'
import type { CSSProperties, ReactNode } from 'react'
import archivo from '../../../tokens/tokens.json'
import { colorCss, css, familia, type Color, type Medida } from '../primitivos/tokens'
import { color, contraste, deComponente, destino, medida, numero, resolver, semanticos, valorDeColor, type Token } from './tokens'

// Las muestras de la página Fundamentos/Semánticos.
// Todos los valores se leen de tokens.json: al cambiar el archivo, cambia la página.

const estilo = (nombre: string): CSSProperties => ({
  fontSize: medida(`typography.${nombre}.font-size`),
  lineHeight: medida(`typography.${nombre}.line-height`),
  fontWeight: numero(`typography.${nombre}.font-weight`),
})

const base: CSSProperties = {
  fontFamily: familia(archivo.primitive['font-family'].sans.$value),
  color: color('text.neutral.default.default'),
}

const rejilla: CSSProperties = {
  ...base,
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
  gap: medida('space.xl'),
}

const codigo: CSSProperties = {
  fontFamily: familia(archivo.primitive['font-family'].mono.$value),
  color: color('text.brand.default.default'),
  overflowWrap: 'anywhere',
}

/** El nombre del token, a qué apunta, para qué sirve, su clase de Tailwind y, si es un color, su contraste. */
function Ficha({ token, medicion, children }: { token: Token; medicion?: ReactNode; children?: ReactNode }) {
  return (
    <div style={{ minWidth: 0 }}>
      <div style={{ ...estilo('label'), overflowWrap: 'anywhere' }}>{token.nombre}</div>
      <div style={{ ...estilo('caption'), color: color('text.neutral.subtle.default') }}>
        <div>{children ?? <>→ {destino(token.valor)}</>}</div>
        <div>{token.descripcion}</div>
        <div style={codigo}>{token.clases}</div>
        {medicion}
      </div>
    </div>
  )
}

/** El contraste de dos colores y si llega al mínimo de docs/accesibilidad.md. «exento» dice por qué no tiene mínimo. */
function Contraste({ uno, otro, minimo, exento }: { uno: Color; otro: Color; minimo: 4.5 | 3; exento?: string }) {
  const valor = contraste(uno, otro)
  const cifra = `${valor.toFixed(2).replace('.', ',')}:1`
  return (
    <div style={{ color: color('text.neutral.default.default') }}>
      Contraste {cifra}{' '}
      {exento ? `(sin mínimo: ${exento})` : `${valor >= minimo ? '✅' : '❌ no llega,'} mínimo ${String(minimo).replace('.', ',')}:1`}
    </div>
  )
}

const desactivado = (nombre: string) => (nombre.endsWith('.disabled') ? 'desactivado' : undefined)

const caja: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: medida('space.sm'),
  minHeight: 72,
  padding: medida('space.lg'),
  marginBottom: medida('space.sm'),
  borderRadius: medida('radius.lg'),
  boxShadow: `inset 0 0 0 1px ${color('border.neutral.default.default')}`,
}

/** El color de texto que va encima de cada fondo. */
function textoPara(fondo: string) {
  const [, , role, modifier, state] = fondo.split('.')
  if (state === 'disabled') return 'text.neutral.default.disabled'
  const intenso = role === 'neutral' ? modifier === 'inverted' : modifier === 'default'
  return `text.${role}.${intenso ? 'inverted' : 'default'}.default`
}

/** El fondo sobre el que se usa cada color de texto o de icono. */
function fondoPara(tinta: string) {
  const [, , role, modifier, state] = tinta.split('.')
  if (state === 'disabled') return 'background.neutral.default.disabled'
  if (modifier === 'inverted')
    return `background.${role}.${role === 'neutral' ? 'inverted' : 'default'}.default`
  return `background.${role}.${role === 'neutral' ? 'default' : 'subtle'}.default`
}

const tinta = (token: Token) => colorCss(resolver<Color>(token.valor))

export function Fondos() {
  return (
    <div style={rejilla}>
      {semanticos('color.background').map((token) => (
        <div key={token.nombre}>
          <div
            style={{ ...caja, ...estilo('body'), background: tinta(token), color: color(textoPara(token.nombre)) }}
          >
            {!token.nombre.includes('.overlay.') && 'Ibuprofeno 400 mg'}
          </div>
          <Ficha
            token={token}
            medicion={
              // El velo no lleva texto encima: no tiene contraste que medir.
              !token.nombre.includes('.overlay.') && <Contraste
                uno={valorDeColor(textoPara(token.nombre))}
                otro={resolver<Color>(token.valor)}
                minimo={4.5}
                exento={desactivado(token.nombre)}
              />
            }
          />
        </div>
      ))}
    </div>
  )
}

export function Textos() {
  return (
    <div style={rejilla}>
      {semanticos('color.text').map((token) => (
        <div key={token.nombre}>
          <div
            style={{ ...caja, ...estilo('body'), background: color(fondoPara(token.nombre)), color: tinta(token) }}
          >
            Hoy te queda una toma
          </div>
          <Ficha
            token={token}
            medicion={
              <Contraste
                uno={resolver<Color>(token.valor)}
                otro={valorDeColor(fondoPara(token.nombre))}
                minimo={4.5}
                exento={desactivado(token.nombre)}
              />
            }
          >
            → {destino(token.valor)}, sobre {fondoPara(token.nombre)}
          </Ficha>
        </div>
      ))}
    </div>
  )
}

export function Iconos() {
  return (
    <div style={rejilla}>
      {semanticos('color.icon').map((token) => (
        <div key={token.nombre}>
          <div style={{ ...caja, background: color(fondoPara(token.nombre)), color: tinta(token) }}>
            <IconPill size={28} aria-hidden="true" />
          </div>
          <Ficha
            token={token}
            medicion={
              <Contraste
                uno={resolver<Color>(token.valor)}
                otro={valorDeColor(fondoPara(token.nombre))}
                minimo={3}
                exento={desactivado(token.nombre)}
              />
            }
          >
            → {destino(token.valor)}, sobre {fondoPara(token.nombre)}
          </Ficha>
        </div>
      ))}
    </div>
  )
}

export function ColoresDeBorde() {
  return (
    <div style={rejilla}>
      {semanticos('color.border').map((token) => {
        const foco = token.nombre.includes('.focus.')
        const [, , role, modifier] = token.nombre.split('.')
        const decorativo = modifier === 'subtle' || (role === 'neutral' && modifier === 'default')
        const linea = `${medida(foco ? 'border-width.focus' : 'border-width.default')} solid ${tinta(token)}`
        return (
          <div key={token.nombre}>
            <div
              style={{
                ...caja,
                background: color('background.neutral.default.default'),
                boxShadow: 'none',
                ...(foco
                  ? { border: `${medida('border-width.default')} solid ${color('border.neutral.strong.default')}`, outline: linea, outlineOffset: 2 }
                  : { border: linea }),
              }}
            />
            <Ficha
              token={token}
              medicion={
                <Contraste
                  uno={resolver<Color>(token.valor)}
                  otro={valorDeColor('background.neutral.default.default')}
                  minimo={3}
                  exento={decorativo ? 'decorativo' : undefined}
                />
              }
            />
          </div>
        )
      })}
    </div>
  )
}

function Fila({ ficha, children }: { ficha: ReactNode; children: ReactNode }) {
  return (
    <div
      style={{
        display: 'flex',
        // En pantallas estrechas, la muestra baja debajo del nombre.
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: medida('space.lg'),
        padding: `${medida('space.lg')} 0`,
        borderBottom: `${medida('border-width.default')} solid ${color('border.neutral.default.default')}`,
      }}
    >
      <div style={{ flex: '0 1 320px', minWidth: 0 }}>{ficha}</div>
      <div style={{ flex: '1 1 280px', minWidth: 0 }}>{children}</div>
    </div>
  )
}

const ejemplos: Record<string, string> = {
  display: 'Buenas tardes, Lucía',
  heading: 'Tu medicación de hoy',
  title: 'Próxima cita',
  body: 'Tienes cita de medicina general el 12 de enero a las 10:30.',
  label: 'Marcar toma',
  caption: 'Actualizado hoy a las 8:15',
}

export function Familia() {
  return (
    <div style={base}>
      {semanticos('font-family').map((token) => (
        <Fila key={token.nombre} ficha={<Ficha token={token} />}>
          <div style={{ ...estilo('heading'), fontFamily: familia(resolver<string[]>(token.valor)) }}>Ibuprofeno 400 mg</div>
        </Fila>
      ))}
    </div>
  )
}

export function Tipografia() {
  return (
    <div style={base}>
      {Object.entries(ejemplos).map(([nombre, ejemplo]) => (
        <Fila
          key={nombre}
          ficha={
            <>
              <div style={{ ...estilo('title') }}>{nombre}</div>
              <div style={{ ...estilo('caption'), ...codigo }}>{semanticos(`typography.${nombre}`)[0].clases}</div>
              {semanticos(`typography.${nombre}`).map((token) => (
                <div key={token.nombre} style={{ ...estilo('caption'), overflowWrap: 'anywhere' }}>
                  {token.nombre}{' '}
                  <span style={{ color: color('text.neutral.subtle.default') }}>→ {destino(token.valor)}</span>
                </div>
              ))}
            </>
          }
        >
          <div style={estilo(nombre)}>{ejemplo}</div>
        </Fila>
      ))}
    </div>
  )
}

export function Espaciado() {
  return (
    <div style={base}>
      {semanticos('space').map((token) => (
        <Fila key={token.nombre} ficha={<Ficha token={token} />}>
          <div
            style={{
              width: css(resolver<Medida>(token.valor)),
              height: 24,
              background: color('background.brand.default.default'),
            }}
          />
        </Fila>
      ))}
    </div>
  )
}

/** Un icono, un recuadro o la altura de un control, a tamaño real. */
function MuestraDeTamano({ nombre, lado }: { nombre: string; lado: string }) {
  if (nombre.startsWith('size.icon.'))
    return <IconPill style={{ width: lado, height: lado }} color={color('icon.brand.default.default')} aria-hidden="true" />
  // Un ancho máximo se enseña como una barra, que se corta si no cabe.
  if (nombre.startsWith('size.container.'))
    return <div style={{ width: lado, maxWidth: '100%', height: 24, background: color('background.brand.default.default') }} />
  return (
    <div
      style={{
        width: nombre.startsWith('size.control.') ? '100%' : lado,
        maxWidth: 160,
        height: lado,
        borderRadius: medida('radius.md'),
        background: color('background.brand.default.default'),
      }}
    />
  )
}

export function Tamanos() {
  return (
    <div style={base}>
      {semanticos('size').map((token) => (
        <Fila key={token.nombre} ficha={<Ficha token={token} />}>
          <MuestraDeTamano nombre={token.nombre} lado={css(resolver<Medida>(token.valor))} />
        </Fila>
      ))}
    </div>
  )
}

const pieza: CSSProperties = {
  width: 112,
  height: 80,
  marginBottom: medida('space.md'),
  background: color('background.neutral.default.default'),
}

export function Radios() {
  return (
    <div style={rejilla}>
      {semanticos('radius').map((token) => (
        <div key={token.nombre}>
          <div
            style={{
              ...pieza,
              background: color('background.brand.subtle.default'),
              border: `${medida('border-width.strong')} solid ${color('border.brand.default.default')}`,
              borderRadius: css(resolver<Medida>(token.valor)),
            }}
          />
          <Ficha token={token} />
        </div>
      ))}
    </div>
  )
}

export function Bordes() {
  return (
    <div style={rejilla}>
      {semanticos('border-width').map((token) => (
        <div key={token.nombre}>
          <div
            style={{
              ...pieza,
              border: `${css(resolver<Medida>(token.valor))} solid ${color('border.brand.default.default')}`,
            }}
          />
          <Ficha token={token} />
        </div>
      ))}
    </div>
  )
}

type PiezasDeSombra = Record<'offsetX' | 'offsetY' | 'blur' | 'spread' | 'color', string>

const sombraCss = ({ offsetX, offsetY, blur, spread, color: tono }: PiezasDeSombra) =>
  [...[offsetX, offsetY, blur, spread].map((pieza) => css(resolver<Medida>(pieza))), colorCss(resolver<Color>(tono))].join(' ')

export function Sombras() {
  return (
    <div
      style={{
        ...rejilla,
        padding: medida('space.xl'),
        background: color('background.neutral.subtle.default'),
        borderRadius: medida('radius.xl'),
      }}
    >
      {semanticos('elevation').map((token) => {
        const partes = token.valor as PiezasDeSombra
        return (
          <div key={token.nombre}>
            <div
              style={{
                ...pieza,
                marginBottom: medida('space.xl'),
                borderRadius: medida('radius.lg'),
                boxShadow: sombraCss(partes),
              }}
            />
            <Ficha token={token}>
              {Object.entries(partes).map(([parte, valor]) => (
                <div key={parte}>
                  {parte} → {destino(valor)}
                </div>
              ))}
            </Ficha>
          </div>
        )
      })}
    </div>
  )
}

/** Enseña un token de componente según lo que guarda: un color, una medida, un texto o una sombra. */
function Muestra({ token }: { token: Token }) {
  const borde = `inset 0 0 0 1px ${color('border.neutral.default.default')}`
  const cuadro: CSSProperties = { width: 40, height: 40, borderRadius: medida('radius.md'), boxShadow: borde }
  const apunta = destino(token.valor)
  const ancho = () => css(resolver<Medida>(token.valor))
  const linea = color('border.brand.default.default')

  if (apunta.startsWith('color.')) {
    const relleno = colorCss(resolver<Color>(token.valor))
    if (apunta.startsWith('color.background.')) return <div style={{ ...cuadro, background: relleno }} />
    if (apunta.startsWith('color.border.'))
      return <div style={{ ...cuadro, boxShadow: 'none', border: `${medida('border-width.strong')} solid ${relleno}` }} />
    // Los colores de texto y de icono se enseñan sobre el fondo que les corresponde.
    return (
      <div
        style={{
          ...cuadro,
          display: 'grid',
          placeItems: 'center',
          background: color(fondoPara(apunta)),
          color: relleno,
          ...estilo('title'),
        }}
      >
        {apunta.startsWith('color.icon.') ? <IconPill size={24} aria-hidden="true" /> : 'Aa'}
      </div>
    )
  }
  if (apunta.startsWith('space.'))
    return <div style={{ width: ancho(), height: 24, background: color('background.brand.default.default') }} />
  if (apunta.startsWith('size.')) return <MuestraDeTamano nombre={apunta} lado={ancho()} />
  if (apunta.startsWith('radius.'))
    return <div style={{ ...cuadro, borderRadius: ancho(), boxShadow: 'none', border: `${medida('border-width.strong')} solid ${linea}` }} />
  if (apunta.startsWith('border-width.'))
    return <div style={{ ...cuadro, borderRadius: 0, boxShadow: 'none', border: `${ancho()} solid ${linea}` }} />
  if (apunta.startsWith('elevation.'))
    return (
      <div style={{ width: 'fit-content', padding: medida('space.sm'), background: color('background.neutral.strong.default') }}>
        <div
          style={{
            ...cuadro,
            width: 32,
            height: 32,
            background: color('background.neutral.raised.default'),
            boxShadow: sombraCss(resolver<PiezasDeSombra>(token.valor)),
          }}
        />
      </div>
    )
  if (apunta.startsWith('font-family.'))
    return <div style={{ ...estilo('title'), fontFamily: familia(resolver<string[]>(token.valor)) }}>Aa</div>
  if (apunta.endsWith('.font-weight'))
    return <div style={{ ...estilo('title'), fontWeight: resolver<number>(token.valor) }}>Aa</div>
  if (apunta.endsWith('.font-size')) return <div style={{ fontSize: ancho(), lineHeight: medida('space.xl') }}>Aa</div>
  // Interlineado: la banda mide lo mismo que una línea de texto.
  return (
    <div style={{ ...estilo('caption'), lineHeight: ancho(), padding: `0 ${medida('space.xs')}`, background: color('background.neutral.strong.default') }}>
      Aa
    </div>
  )
}

export function DeComponente({ nombre }: { nombre: string }) {
  return (
    <div style={{ ...rejilla, gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 400px), 1fr))', gap: medida('space.lg') }}>
      {deComponente(nombre).map((token) => (
        <div key={token.nombre} style={{ display: 'grid', gridTemplateColumns: '48px 1fr', alignItems: 'start', gap: medida('space.md') }}>
          <Muestra token={token} />
          <Ficha token={token} />
        </div>
      ))}
    </div>
  )
}
