import archivo from '../../../tokens/tokens.json'

// Lee tokens.json y prepara sus valores para la página Fundamentos/Primitivos.

export type Medida = { value: number; unit: string }
export type Color = { colorSpace: string; components: number[]; alpha?: number; hex: string }
type Grupo<T> = Record<string, { $value: T }>

/** Lista los tokens de un grupo, sin las propiedades del formato, que empiezan por «$». */
export function lista<T>(grupo: object): [string, T][] {
  return Object.entries(grupo as Grupo<T>)
    .filter(([nombre]) => !nombre.startsWith('$'))
    .map(([nombre, token]) => [nombre, token.$value])
}

/** Ordena de menor a mayor: el navegador pondría «050» al final. */
export function medidas(grupo: object) {
  return lista<Medida>(grupo).sort((a, b) => enPx(a[1]) - enPx(b[1]))
}

export const enPx = ({ value, unit }: Medida) => (unit === 'rem' ? value * 16 : value)
export const css = ({ value, unit }: Medida) => `${value}${unit}`
export const texto = (m: Medida) => (m.unit === 'rem' ? `${css(m)} · ${enPx(m)}px` : css(m))
export const colorCss = ({ colorSpace, components, alpha = 1 }: Color) =>
  colorSpace === 'oklch'
    ? `oklch(${components.join(' ')} / ${alpha})`
    : `color(${colorSpace} ${components.join(' ')} / ${alpha})`
export const familia = (nombres: string[]) =>
  nombres.map((n) => (/^[a-z-]+$/i.test(n) ? n : `"${n}"`)).join(', ')

export const tokens = archivo.primitive
