// Lee las reglas de tokens/contrast-pairs.json, genera todas las parejas de colores,
// mide el contraste de cada una y guarda el resultado en docs/contraste.md.
//
// npm run contrast     escribe el archivo y termina con error si alguna pareja no llega

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const leer = (ruta) => JSON.parse(readFileSync(join(raiz, ruta), 'utf8'))
const archivo = leer('tokens/tokens.json')
const { groups, rules, notMeasured } = leer('tokens/contrast-pairs.json')

// 1. Leer los colores semánticos

const buscar = (ruta) => ruta.split('.').reduce((grupo, parte) => grupo[parte], archivo)
const resolver = (valor) => (typeof valor === 'string' ? resolver(buscar(valor.slice(1, -1)).$value) : valor)

const listar = (nodo, ruta) =>
  '$value' in nodo
    ? [{ nombre: ruta, apunta: nodo.$value.slice(1, -1).replace('primitive.color.', ''), ...resolver(nodo.$value) }]
    : Object.entries(nodo)
        .filter(([parte]) => !parte.startsWith('$'))
        .flatMap(([parte, hijo]) => listar(hijo, `${ruta}.${parte}`))

const todosLosColores = listar(archivo.semantic.color, 'color')
// Lo que no lleva nada encima, como el velo de un diálogo, se deja fuera a propósito en contrast-pairs.json.
for (const nombre of notMeasured.tokens) {
  if (!todosLosColores.some((color) => color.nombre === nombre)) throw new Error(`${nombre} no corresponde a ningún token.`)
}
const colores = todosLosColores.filter(({ nombre }) => !notMeasured.tokens.includes(nombre))
for (const { nombre, alpha = 1 } of colores) {
  if (alpha !== 1) throw new Error(`${nombre} es transparente: su contraste depende de lo que tenga detrás.`)
}

// 2. Aplicar los patrones: un * vale por una sola pieza del nombre

const encaja = (patron, nombre) => {
  const piezas = nombre.split('.')
  const partes = patron.split('.')
  return partes.length === piezas.length && partes.every((parte, i) => parte === '*' || parte === piezas[i])
}

const elegir = (patron) => {
  const elegidos = colores.filter(({ nombre }) => encaja(patron, nombre))
  if (!elegidos.length) throw new Error(`${patron} no corresponde a ningún token.`)
  return elegidos
}

const fondos = Object.fromEntries(
  Object.entries(groups).map(([grupo, { backgrounds }]) => [grupo, backgrounds.flatMap(elegir)]),
)

// Cada fondo tiene que estar en un grupo, y solo en uno: si no, sus parejas no se medirían.
for (const { nombre } of colores.filter(({ nombre }) => nombre.startsWith('color.background.'))) {
  const veces = Object.values(fondos).flat().filter((fondo) => fondo.nombre === nombre).length
  if (veces !== 1) {
    throw new Error(`${nombre} está en ${veces} grupos de tokens/contrast-pairs.json y debe estar en uno.`)
  }
}

// 3. Medir con la fórmula de WCAG 2.2

const luminancia = ({ hex }) =>
  [0.2126, 0.7152, 0.0722].reduce((suma, peso, i) => {
    const canal = parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255
    return suma + peso * (canal <= 0.04045 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4)
  }, 0)

const contraste = (uno, otro) => {
  const [oscura, clara] = [luminancia(uno), luminancia(otro)].sort((a, b) => a - b)
  return (clara + 0.05) / (oscura + 0.05)
}

const resultados = rules.map((regla) => {
  const fuera = regla.except.flatMap(elegir)
  const parejas = elegir(regla.foreground)
    .filter((color) => !fuera.includes(color))
    .flatMap((color) =>
      fondos[regla.on].map((fondo) => {
        const valor = contraste(color, fondo)
        return { color, fondo, valor, minimo: regla.minimum, pasa: valor >= regla.minimum }
      }),
    )
  return { ...regla, fuera, parejas }
})

// 4. Escribir el resultado

const cifra = (numero) => `${String(numero).replace('.', ',')}:1`
const tabla = (parejas) =>
  [
    '| Color | Fondo | Primitivos | Contraste | Mínimo | |',
    '|---|---|---|---|---|---|',
    ...parejas.map(
      ({ color, fondo, valor, minimo, pasa }) =>
        `| \`${color.nombre}\` | \`${fondo.nombre}\` | \`${color.apunta}\` sobre \`${fondo.apunta}\` | ${cifra(valor.toFixed(2))} | ${cifra(minimo)} | ${pasa ? '✅' : '❌'} |`,
    ),
  ].join('\n')

const todas = resultados.flatMap(({ parejas }) => parejas)
const fallos = todas.filter(({ pasa }) => !pasa)

const documento = `<!-- Generado por scripts/contrast.mjs a partir de tokens/contrast-pairs.json y tokens/tokens.json. No lo edites a mano: ejecuta npm run contrast. -->

# Contraste de los colores

El contraste de cada color con todos los fondos sobre los que puede ir, según las reglas de [\`tokens/contrast-pairs.json\`](../tokens/contrast-pairs.json). Los mínimos son los de la [guía de accesibilidad](accesibilidad.md#1-contraste).

## Resumen

| Regla | Mínimo | Parejas | Pasan | No pasan | La más justa |
|---|---|---|---|---|---|
${resultados
  .map(({ name, minimum, parejas }) => {
    const no = parejas.filter(({ pasa }) => !pasa).length
    const peor = Math.min(...parejas.map(({ valor }) => valor))
    return `| ${name} | ${cifra(minimum)} | ${parejas.length} | ${parejas.length - no} | ${no} | ${cifra(peor.toFixed(2))} |`
  })
  .join('\n')}
| **Total** | | **${todas.length}** | **${todas.length - fallos.length}** | **${fallos.length}** | |

## Colores que no se miden

${notMeasured.tokens.map((nombre) => `\`${nombre}\``).join(', ')}. ${notMeasured.reason}

## Parejas que no pasan

${fallos.length ? tabla(fallos) : 'Ninguna.'}

## Todas las parejas

${resultados
  .map(
    ({ name, exceptReason, fuera, parejas }) =>
      `### ${name}\n\n${exceptReason ? `No se miden ${fuera.map(({ nombre }) => `\`${nombre}\``).join(', ')}. ${exceptReason}\n\n` : ''}${tabla(parejas)}`,
  )
  .join('\n\n')}
`

writeFileSync(join(raiz, 'docs/contraste.md'), documento)
console.log(`${todas.length} parejas medidas: ${todas.length - fallos.length} pasan y ${fallos.length} no.`)
for (const { color, fondo, valor, minimo } of fallos) {
  console.log(`  ${cifra(valor.toFixed(2))} (mínimo ${cifra(minimo)})  ${color.nombre} sobre ${fondo.nombre}`)
}
if (fallos.length) process.exitCode = 1
