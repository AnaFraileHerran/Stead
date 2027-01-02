// Lee tokens/tokens.json y genera tres archivos:
//   src/styles/tokens.css  una variable CSS por token
//   src/styles/theme.css   las clases de Tailwind de los tokens semánticos y de componente
//   docs/tokens.md         la tabla con la clase de cada token y el token al que apunta
//
// npm run tokens             escribe los archivos
// npm run tokens --check     solo comprueba que están al día, sin escribirlos

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from 'tailwindcss'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const leer = (ruta) => readFileSync(join(raiz, ruta), 'utf8')
const archivo = JSON.parse(leer('tokens/tokens.json'))

// 1. Leer los tokens

/** Lista los tokens de un grupo, con su ruta completa y su tipo, que se hereda del grupo. */
function listar(nodo, ruta = [], tipoHeredado) {
  const tipo = nodo.$type ?? tipoHeredado
  if ('$value' in nodo) return [{ ruta, tipo, valor: nodo.$value }]
  return Object.entries(nodo)
    .filter(([nombre]) => !nombre.startsWith('$'))
    .flatMap(([nombre, hijo]) => listar(hijo, [...ruta, nombre], tipo))
}

const tokens = listar(archivo)
const nombres = new Set(tokens.map(({ ruta }) => ruta.join('.')))
const nivel = (nombre) => tokens.filter(({ ruta }) => ruta[0] === nombre)

// 2. Convertir cada valor en CSS

const variable = (ruta) => `--${ruta.join('-')}`
const esAlias = (valor) => typeof valor === 'string' && valor.startsWith('{')

function aCss(valor, tipo, token) {
  if (esAlias(valor)) {
    const destino = valor.slice(1, -1)
    if (!nombres.has(destino)) throw new Error(`${token} apunta a ${destino}, que no existe.`)
    return `var(${variable(destino.split('.'))})`
  }
  switch (tipo) {
    case 'color': {
      const { colorSpace, components, alpha = 1 } = valor
      const canales = components.join(' ') + (alpha === 1 ? '' : ` / ${alpha}`)
      return colorSpace === 'oklch' ? `oklch(${canales})` : `color(${colorSpace} ${canales})`
    }
    case 'dimension':
      return `${valor.value}${valor.unit}`
    case 'fontWeight':
      return String(valor)
    case 'fontFamily':
      return [valor].flat().map((nombre) => (/^[a-z-]+$/i.test(nombre) ? nombre : `'${nombre}'`)).join(', ')
    case 'shadow':
      return ['offsetX', 'offsetY', 'blur', 'spread', 'color']
        .map((pieza) => aCss(valor[pieza], pieza === 'color' ? 'color' : 'dimension', token))
        .join(' ')
    default:
      throw new Error(`${token} es de tipo «${tipo}» y este programa no sabe escribirlo.`)
  }
}

// 3. Decidir la clase de cada token

/** Utilidad de Tailwind y nombre que lee en el tema, según la propiedad que guarda el token. */
const utilidades = {
  background: ['bg', 'color'],
  text: ['text', 'color'],
  icon: ['text', 'color'],
  border: ['border', 'color'],
  space: ['p', 'spacing'],
  padding: ['p', 'spacing'],
  'padding-x': ['px', 'spacing'],
  'padding-y': ['py', 'spacing'],
  gap: ['gap', 'spacing'],
  height: ['h', 'height'],
  width: ['w', 'width'],
  'min-height': ['min-h', 'min-height'],
  'max-width': ['max-w', 'container'],
  'icon-size': ['size', 'size'],
  size: ['size', 'size'],
  radius: ['rounded', 'radius'],
  'border-width': ['border', 'border-width'],
  'focus-offset': ['outline-offset', 'outline-offset'],
  elevation: ['shadow', 'shadow'],
  'font-family': ['font', 'font'],
  'font-size': ['text', 'text'],
  'line-height': ['leading', 'leading'],
  'font-weight': ['font', 'font-weight'],
}

/** Devuelve las clases de un token y las líneas que necesita el tema para que existan. */
function clasesDe({ ruta, tipo }) {
  const [capa, ...partes] = ruta
  const valor = `var(${variable(ruta)})`

  // Un estilo de texto reúne tres tokens en una sola clase: text-heading.
  if (capa === 'semantic' && partes[0] === 'typography') {
    const [, estilo, propiedad] = partes
    const lineas = propiedad === 'font-size' ? `--text-${estilo}` : `--text-${estilo}--${propiedad}`
    return { clases: [`text-${estilo}`], tema: [[lineas, valor]] }
  }

  // En los colores, «default» no se escribe en la clase: bg-background-brand.
  const cortas = capa === 'semantic' && tipo === 'color' ? partes.slice(1) : partes
  const propiedad = capa === 'semantic' ? cortas[0] : cortas.findLast((parte) => parte in utilidades)
  const nombre = (tipo === 'color' ? cortas.filter((parte) => parte !== 'default') : cortas).join('-')
  let [utilidad, tema] = utilidades[propiedad]

  // El foco se dibuja con un contorno, por fuera del borde.
  if (cortas.includes('focus') && utilidad === 'border') {
    utilidad = 'outline'
    if (tema === 'border-width') tema = 'outline-width'
  }
  // Los controles solo fijan la altura: el ancho depende de su contenido.
  if (cortas[0] === 'size' && cortas[1] === 'control') [utilidad, tema] = utilidades.height
  // Un contenedor solo fija hasta dónde puede crecer a lo ancho.
  else if (cortas[0] === 'size' && cortas[1] === 'container') [utilidad, tema] = utilidades['max-width']

  // La clase es border-width-default, no border-border-width-default. Igual con font-family-default y size-icon-md.
  else if (capa === 'semantic' && ['border-width', 'font-family', 'size'].includes(propiedad)) {
    const corto = nombre.replace(/^\w+-/, '')
    return { clases: [`${utilidad}-${corto}`], tema: [[`--${tema}-${corto}`, valor]] }
  }

  const clases = [`${utilidad}-${nombre}`]
  // Un espacio sirve igual de margen interior que de separación.
  if (propiedad === 'space') clases.push(`gap-${nombre}`)
  return { clases, tema: [[`--${tema}-${nombre}`, valor]] }
}

const conClase = [...nivel('semantic'), ...nivel('component')].map((token) => ({
  ...token,
  ...clasesDe(token),
}))

// 4. Escribir los archivos

const aviso = 'Generado por scripts/build-tokens.mjs a partir de tokens/tokens.json. No lo edites a mano: cambia tokens.json y ejecuta npm run tokens.'

const titulos = { primitive: 'Primitivos', semantic: 'Semánticos', component: 'De componente' }

const tokensCss = `/* ${aviso} */

:root {
${Object.entries(titulos)
  .map(([capa, titulo]) =>
    [
      `  /* ${titulo} */`,
      ...nivel(capa).map(({ ruta, tipo, valor }) => `  ${variable(ruta)}: ${aCss(valor, tipo, ruta.join('.'))};`),
    ].join('\n'),
  )
  .join('\n\n')}
}
`

const lineasDeTema = conClase.flatMap(({ tema }) => tema)
const themeCss = `/* ${aviso} */

/* «inline» hace que cada clase use directamente la variable de tokens.css. */
@theme inline {
${lineasDeTema.map(([nombre, valor]) => `  ${nombre}: ${valor};`).join('\n')}
}
`

/** El token al que apunta, o los de cada pieza si es una sombra. */
const apuntaA = (valor) =>
  typeof valor === 'string'
    ? `\`${valor.slice(1, -1)}\``
    : Object.entries(valor).map(([pieza, alias]) => `${pieza}: ${apuntaA(alias)}`).join('<br>')

const tabla = (lista) =>
  [
    '| Token | Clase de Tailwind | Apunta a |',
    '|---|---|---|',
    ...lista.map(({ ruta, clases, valor }) => `| \`${ruta.join('.')}\` | ${clases.map((c) => `\`${c}\``).join(', ')} | ${apuntaA(valor)} |`),
  ].join('\n')

const mayuscula = (texto) => texto[0].toUpperCase() + texto.slice(1)

const tokensMd = `<!-- ${aviso} -->

# Clases de los tokens

Qué clase de Tailwind se escribe para usar cada token y a qué token apunta.

- **La clase se forma con la utilidad de Tailwind y el nombre del token:** \`bg-\` pinta el fondo, \`text-\` el texto o el icono, \`border-\` el borde, \`outline-\` el foco, \`rounded-\` las esquinas, \`h-\` la altura, \`w-\` el ancho, \`max-w-\` el ancho máximo, \`min-h-\` la altura mínima, \`size-\` el tamaño de un icono y \`shadow-\` la sombra.
- **En los colores no se escribe \`default\`.**
- **Los estilos de texto reúnen tres tokens en una clase:** \`text-heading\` pone el tamaño, el interlineado y el peso.
- **Para un solo lado se cambia solo la utilidad:** \`pl-\` (izquierda) o \`pr-\` (derecha) en vez de \`px-\`, con el mismo nombre detrás.
- **Los primitivos no tienen clase,** porque los componentes y las pantallas no los usan directamente.

## Semánticos

${tabla(conClase.filter(({ ruta }) => ruta[0] === 'semantic'))}

## De componente

${Object.keys(archivo.component)
  .map(
    (componente) =>
      `### ${mayuscula(componente)}\n\n${tabla(conClase.filter(({ ruta }) => ruta[0] === 'component' && ruta[1] === componente))}`,
  )
  .join('\n\n')}
`

// 5. Comprobar que las clases funcionan y no pisan nada de Tailwind

const temaDeTailwind = readFileSync(createRequire(import.meta.url).resolve('tailwindcss/theme.css'), 'utf8')
const clases = [...new Set(conClase.flatMap((token) => token.clases))]
const crear = async (tema) => (await compile(`${tema}\n@tailwind utilities;`)).build(clases)
const existen = (css) => clases.filter((clase) => css.includes(`.${clase} {`))

const yaEnTailwind = existen(await crear(temaDeTailwind))
if (yaEnTailwind.length) throw new Error(`Tailwind ya tiene estas clases: ${yaEnTailwind.join(', ')}.`)

const pisadas = lineasDeTema.map(([nombre]) => nombre).filter((nombre) => temaDeTailwind.includes(`${nombre}:`))
if (pisadas.length) throw new Error(`Estos nombres cambiarían la escala de Tailwind: ${pisadas.join(', ')}.`)

const creadas = new Set(existen(await crear(`${temaDeTailwind}\n${themeCss}`)))
const sinCrear = clases.filter((clase) => !creadas.has(clase))
if (sinCrear.length) throw new Error(`Tailwind no crea estas clases: ${sinCrear.join(', ')}.`)

for (const [que, lista] of [
  ['variable', tokens.map(({ ruta }) => variable(ruta))],
  ['nombre del tema', lineasDeTema.map(([nombre]) => nombre)],
]) {
  const repetido = lista.find((nombre, i) => lista.indexOf(nombre) !== i)
  if (repetido) throw new Error(`Dos tokens comparten el mismo ${que}: ${repetido}.`)
}

// 6. Guardar, o solo comprobar

const salidas = {
  'src/styles/tokens.css': tokensCss,
  'src/styles/theme.css': themeCss,
  'docs/tokens.md': tokensMd,
}

// npm se queda con las opciones que no van detrás de «--» y las pasa como variable de entorno.
if (process.argv.includes('--check') || process.env.npm_config_check) {
  const viejos = Object.entries(salidas)
    .filter(([ruta, texto]) => !existsSync(join(raiz, ruta)) || leer(ruta) !== texto)
    .map(([ruta]) => ruta)
  if (viejos.length) {
    console.error(`No están al día: ${viejos.join(', ')}. Ejecuta npm run tokens.`)
    process.exit(1)
  }
  console.log('Los archivos generados están al día.')
} else {
  for (const [ruta, texto] of Object.entries(salidas)) {
    mkdirSync(dirname(join(raiz, ruta)), { recursive: true })
    writeFileSync(join(raiz, ruta), texto)
  }
  console.log(`${tokens.length} variables y ${clases.length} clases generadas.`)
}
