import type { CSSProperties, ReactNode } from 'react'
import archivo from '../../tokens/tokens.json'

// Las muestras de la página Fundamentos/Primitivos.
// Todos los valores se leen de tokens.json: al cambiar el archivo, cambia la página.

type Medida = { value: number; unit: string }
type Color = { colorSpace: string; components: number[]; alpha?: number; hex: string }
type Grupo<T> = Record<string, { $value: T }>

/** Lista los tokens de un grupo, sin las propiedades del formato, que empiezan por «$». */
function lista<T>(grupo: object): [string, T][] {
  return Object.entries(grupo as Grupo<T>)
    .filter(([nombre]) => !nombre.startsWith('$'))
    .map(([nombre, token]) => [nombre, token.$value])
}

/** Ordena de menor a mayor: el navegador pondría «050» al final. */
function medidas(grupo: object) {
  return lista<Medida>(grupo).sort((a, b) => enPx(a[1]) - enPx(b[1]))
}

const enPx = ({ value, unit }: Medida) => (unit === 'rem' ? value * 16 : value)
const css = ({ value, unit }: Medida) => `${value}${unit}`
const texto = (m: Medida) => (m.unit === 'rem' ? `${css(m)} · ${enPx(m)}px` : css(m))
const colorCss = ({ colorSpace, components, alpha = 1 }: Color) =>
  colorSpace === 'oklch'
    ? `oklch(${components.join(' ')} / ${alpha})`
    : `color(${colorSpace} ${components.join(' ')} / ${alpha})`
const familia = (nombres: string[]) =>
  nombres.map((n) => (/^[a-z-]+$/i.test(n) ? n : `"${n}"`)).join(', ')

const tokens = archivo.primitive
const { color, spacing, radius, shadow, breakpoint } = tokens
const slate = (tono: Exclude<keyof typeof color.slate, '$type'>) => colorCss(color.slate[tono].$value)
const marca = colorCss(color.brand['800'].$value)
const marcaSuave = colorCss(color.brand['100'].$value)
const sans = familia(tokens['font-family'].sans.$value)

const base: CSSProperties = { fontFamily: sans, color: slate('900'), fontSize: 14, lineHeight: '20px' }
const rejilla = (minimo: number): CSSProperties => ({
  ...base,
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(${minimo}px, 1fr))`,
  gap: css(spacing['600'].$value),
})

function Etiqueta({ nombre, valor }: { nombre: string; valor: string }) {
  return (
    <div>
      <div style={{ fontWeight: 600 }}>{nombre}</div>
      <div style={{ color: slate('600') }}>{valor}</div>
    </div>
  )
}

function Fila({ nombre, valor, children }: { nombre: string; valor: string; children: ReactNode }) {
  return (
    <div
      style={{
        display: 'flex',
        // En pantallas estrechas, la muestra baja debajo del nombre.
        flexWrap: 'wrap',
        gap: css(spacing['400'].$value),
        alignItems: 'center',
        padding: `${css(spacing['200'].$value)} 0`,
        borderBottom: `1px solid ${slate('200')}`,
      }}
    >
      <div style={{ width: 180 }}>
        <Etiqueta nombre={nombre} valor={valor} />
      </div>
      <div style={{ flex: '1 1 240px', minWidth: 0 }}>{children}</div>
    </div>
  )
}

export function Colores() {
  return (
    <div style={{ ...base, display: 'grid', gap: css(spacing['800'].$value) }}>
      {Object.entries(color)
        .filter(([nombre]) => !nombre.startsWith('$'))
        .map(([nombre, escala]) => (
          <div key={nombre}>
            <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>{nombre}</div>
            <div style={{ ...rejilla(78), gap: css(spacing['200'].$value) }}>
              {lista<Color>(escala as object).map(([tono, valor]) => (
                <div key={tono}>
                  <div
                    style={{
                      height: 56,
                      marginBottom: 8,
                      background: colorCss(valor),
                      borderRadius: css(radius['200'].$value),
                      boxShadow: `inset 0 0 0 1px ${colorCss(shadow.color['10'].$value)}`,
                    }}
                  />
                  <Etiqueta nombre={`${nombre}.${tono}`} valor={valor.hex} />
                </div>
              ))}
            </div>
          </div>
        ))}
    </div>
  )
}

export function Espaciado() {
  return (
    <div style={base}>
      {medidas(spacing).map(([nombre, valor]) => (
        <Fila key={nombre} nombre={`spacing.${nombre}`} valor={texto(valor)}>
          <div style={{ width: css(valor), height: 16, background: marca }} />
        </Fila>
      ))}
    </div>
  )
}

export function Radios() {
  return (
    <div style={rejilla(130)}>
      {medidas(radius).map(([nombre, valor]) => (
        <div key={nombre}>
          <div
            style={{
              width: 96,
              height: 96,
              marginBottom: 8,
              background: marcaSuave,
              border: `2px solid ${marca}`,
              borderRadius: css(valor),
            }}
          />
          <Etiqueta nombre={`radius.${nombre}`} valor={texto(valor)} />
        </div>
      ))}
    </div>
  )
}

export function Bordes() {
  return (
    <div style={rejilla(130)}>
      {medidas(tokens['border-width']).map(([nombre, valor]) => (
        <div key={nombre}>
          <div
            style={{
              width: 96,
              height: 64,
              marginBottom: 8,
              background: slate('100'),
              border: `${css(valor)} solid ${marca}`,
            }}
          />
          <Etiqueta nombre={`border-width.${nombre}`} valor={texto(valor)} />
        </div>
      ))}
    </div>
  )
}

export function Familias() {
  return (
    <div style={base}>
      {lista<string[]>(tokens['font-family']).map(([nombre, valor]) => (
        <Fila key={nombre} nombre={`font-family.${nombre}`} valor={valor[0]}>
          <div style={{ fontFamily: familia(valor), fontSize: 24, lineHeight: '32px' }}>
            Ibuprofeno 400 mg, a las 16:00
          </div>
        </Fila>
      ))}
    </div>
  )
}

export function Tamanos() {
  return (
    <div style={base}>
      {medidas(tokens['font-size']).map(([nombre, valor]) => (
        <Fila key={nombre} nombre={`font-size.${nombre}`} valor={texto(valor)}>
          <div style={{ fontSize: css(valor), lineHeight: 1.25 }}>¿Cómo te encuentras hoy?</div>
        </Fila>
      ))}
    </div>
  )
}

export function Pesos() {
  return (
    <div style={base}>
      {lista<number>(tokens['font-weight']).map(([nombre, valor]) => (
        <Fila key={nombre} nombre={`font-weight.${nombre}`} valor={String(valor)}>
          <div style={{ fontWeight: valor, fontSize: 24, lineHeight: '32px' }}>
            ¿Cómo te encuentras hoy?
          </div>
        </Fila>
      ))}
    </div>
  )
}

export function Interlineados() {
  return (
    <div style={rejilla(220)}>
      {medidas(tokens['line-height']).map(([nombre, valor]) => (
        <div key={nombre}>
          <Etiqueta nombre={`line-height.${nombre}`} valor={texto(valor)} />
          <div
            style={{
              marginTop: 8,
              lineHeight: css(valor),
              // Un renglón con fondo y otro sin él, para que se vea la altura de cada uno.
              backgroundImage: `linear-gradient(${marcaSuave} 50%, transparent 50%)`,
              backgroundSize: `100% calc(${css(valor)} * 2)`,
            }}
          >
            Hoy te queda una toma.
            <br />
            Tienes un resultado nuevo.
            <br />
            Tu cita es el 12 de enero.
          </div>
        </div>
      ))}
    </div>
  )
}

function MuestraSombra({ nombre, valor, sombra }: { nombre: string; valor: string; sombra: string }) {
  return (
    <div>
      <div
        style={{
          width: 112,
          height: 72,
          marginBottom: 20,
          background: 'white',
          borderRadius: css(radius['200'].$value),
          boxShadow: sombra,
        }}
      />
      <Etiqueta nombre={nombre} valor={valor} />
    </div>
  )
}

/** Cada muestra cambia una sola pieza; las otras dos se quedan fijas. */
export function Sombras() {
  const y = css(shadow.offset['400'].$value)
  const blur = css(shadow.blur['800'].$value)
  const tinta = colorCss(shadow.color['25'].$value)
  const grupo: CSSProperties = {
    ...rejilla(150),
    padding: css(spacing['600'].$value),
    marginBottom: css(spacing['400'].$value),
    background: slate('50'),
    borderRadius: css(radius['300'].$value),
  }
  return (
    <div style={base}>
      <div style={grupo}>
        {medidas(shadow.offset).map(([n, v]) => (
          <MuestraSombra key={n} nombre={`shadow.offset.${n}`} valor={texto(v)} sombra={`0 ${css(v)} ${blur} ${tinta}`} />
        ))}
      </div>
      <div style={grupo}>
        {medidas(shadow.blur).map(([n, v]) => (
          <MuestraSombra key={n} nombre={`shadow.blur.${n}`} valor={texto(v)} sombra={`0 ${y} ${css(v)} ${tinta}`} />
        ))}
      </div>
      <div style={grupo}>
        {lista<Color>(shadow.color).map(([n, v]) => (
          <MuestraSombra
            key={n}
            nombre={`shadow.color.${n}`}
            valor={`negro al ${Math.round((v.alpha ?? 1) * 100)} %`}
            sombra={`0 ${y} ${blur} ${colorCss(v)}`}
          />
        ))}
      </div>
    </div>
  )
}

export function Breakpoints() {
  const todos = medidas(breakpoint)
  const mayor = Math.max(...todos.map(([, valor]) => enPx(valor)))
  return (
    <div style={base}>
      {todos.map(([nombre, valor]) => (
        <Fila key={nombre} nombre={`breakpoint.${nombre}`} valor={texto(valor)}>
          <div
            style={{
              width: `${(enPx(valor) / mayor) * 100}%`,
              height: 24,
              background: marcaSuave,
              borderRight: `4px solid ${marca}`,
            }}
          />
        </Fila>
      ))}
    </div>
  )
}
