import archivo from '../../../tokens/tokens.json'
import { colorCss, css, type Color, type Medida } from '../primitivos/tokens'

// Lee la capa semantic de tokens.json y sigue cada alias hasta su primitivo.

type Grupo = { [nombre: string]: unknown }
export type Token = { nombre: string; valor: unknown; descripcion: string }

/** Busca lo que hay en una ruta, como «primitive.color.brand.800». */
const buscar = (ruta: string) =>
  ruta.split('.').reduce<unknown>((grupo, parte) => (grupo as Grupo)[parte], archivo)

/** «{primitive.color.brand.800}» → «color.brand.800». */
export const destino = (alias: unknown) => String(alias).slice(1, -1).replace('primitive.', '')

/** El valor del primitivo al que apunta un alias. */
export const resolver = <T>(alias: unknown) =>
  (buscar(String(alias).slice(1, -1)) as { $value: T }).$value

/** Todos los tokens de un grupo semántico, con su nombre completo. */
export function semanticos(ruta: string): Token[] {
  const recorrer = (nodo: Grupo, nombre: string): Token[] =>
    '$value' in nodo
      ? [{ nombre, valor: nodo.$value, descripcion: String(nodo.$description) }]
      : Object.entries(nodo)
          .filter(([parte]) => !parte.startsWith('$'))
          .flatMap(([parte, hijo]) => recorrer(hijo as Grupo, `${nombre}.${parte}`))
  return recorrer(buscar(`semantic.${ruta}`) as Grupo, ruta)
}

const alias = (ruta: string) => (buscar(`semantic.${ruta}`) as { $value: unknown }).$value

export const color = (ruta: string) => colorCss(resolver<Color>(alias(`color.${ruta}`)))
export const medida = (ruta: string) => css(resolver<Medida>(alias(ruta)))
export const numero = (ruta: string) => resolver<number>(alias(ruta))
