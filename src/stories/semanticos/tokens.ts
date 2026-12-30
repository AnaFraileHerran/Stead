import tablaDeClases from '../../../docs/tokens.md?raw'
import archivo from '../../../tokens/tokens.json'
import { colorCss, css, type Color, type Medida } from '../primitivos/tokens'

// Lee las capas semantic y component de tokens.json y sigue cada alias hasta su valor.

type Grupo = { [nombre: string]: unknown }
export type Token = { nombre: string; valor: unknown; descripcion: string; clases: string }

/** La clase de Tailwind de cada token, leída de la tabla que genera npm run tokens. */
const clases = new Map(
  [...tablaDeClases.matchAll(/^\| `([^`]+)` \| ([^|]+) \|/gm)].map(([, token, clase]) => [token, clase.replaceAll('`', '')]),
)

/** Busca lo que hay en una ruta, como «primitive.color.brand.800». */
const buscar = (ruta: string) =>
  ruta.split('.').reduce<unknown>((grupo, parte) => (grupo as Grupo)[parte], archivo)

/** «{primitive.color.brand.800}» → «color.brand.800»: el nombre del token al que apunta, sin su nivel. */
export const destino = (alias: unknown) => String(alias).slice(1, -1).replace(/^\w+\./, '')

/** El valor final de un alias, aunque pase por varios tokens. */
export function resolver<T>(alias: unknown): T {
  const { $value } = buscar(String(alias).slice(1, -1)) as { $value: unknown }
  return typeof $value === 'string' && $value.startsWith('{') ? resolver<T>($value) : ($value as T)
}

/** Todos los tokens de un grupo, con su nombre completo menos el nivel. */
function listar(nivel: 'semantic' | 'component', ruta: string): Token[] {
  const recorrer = (nodo: Grupo, nombre: string): Token[] =>
    '$value' in nodo
      ? [
          {
            nombre,
            valor: nodo.$value,
            descripcion: String(nodo.$description),
            clases: clases.get(`${nivel}.${nombre}`) ?? '',
          },
        ]
      : Object.entries(nodo)
          .filter(([parte]) => !parte.startsWith('$'))
          .flatMap(([parte, hijo]) => recorrer(hijo as Grupo, `${nombre}.${parte}`))
  return recorrer(buscar(`${nivel}.${ruta}`) as Grupo, ruta)
}

export const semanticos = (ruta: string) => listar('semantic', ruta)
export const deComponente = (componente: string) => listar('component', componente)

const alias = (ruta: string) => (buscar(`semantic.${ruta}`) as { $value: unknown }).$value

export const color = (ruta: string) => colorCss(resolver<Color>(alias(`color.${ruta}`)))
export const medida = (ruta: string) => css(resolver<Medida>(alias(ruta)))
export const numero = (ruta: string) => resolver<number>(alias(ruta))

/** El valor de un token semántico de color, para medirlo. */
export const valorDeColor = (ruta: string) => resolver<Color>(alias(`color.${ruta}`))

/** Cuánta luz da un color, de 0 (negro) a 1 (blanco), con la fórmula de WCAG 2.2. */
function luminancia({ hex }: Color) {
  const [rojo, verde, azul] = [1, 3, 5].map((inicio) => {
    const canal = parseInt(hex.slice(inicio, inicio + 2), 16) / 255
    return canal <= 0.04045 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * rojo + 0.7152 * verde + 0.0722 * azul
}

/** El contraste entre dos colores opacos: de 1 (iguales) a 21 (negro sobre blanco). */
export function contraste(uno: Color, otro: Color) {
  const [oscura, clara] = [luminancia(uno), luminancia(otro)].sort((a, b) => a - b)
  return (clara + 0.05) / (oscura + 0.05)
}
