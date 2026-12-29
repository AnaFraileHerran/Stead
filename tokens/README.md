# Cómo se construye un token

Este es el manual para crear o cambiar un token de Stead DS. Todo token nuevo sigue estas reglas, para que cualquiera, persona o agente de IA, pueda encontrarlo y entenderlo.

> **Token:** un valor visual con nombre propio (un color, un espacio, un radio…) que se define una sola vez y se usa en todas partes, como una variable de Figma. Si cambia el token, cambia todo lo que lo usa.

Todos los tokens viven en un único archivo, [`tokens.json`](tokens.json), tal como decide el [ADR-001](../docs/adr/001-alcance.md). Nunca se escribe un valor visual directamente en el código.

**Hoy `tokens.json` tiene los niveles `primitive` y `semantic`.** Los tokens `component` de este manual son ejemplos: todavía no existen.

## 1. Los tres niveles

Los tokens se organizan en tres niveles, como pisos de un edificio. Cada piso **solo se apoya en el de justo debajo**.

| Nivel | Para qué sirve | Su valor es… | Ejemplo |
|---|---|---|---|
| **primitive** | La paleta en bruto: todos los valores disponibles, sin decir para qué sirven. | Un valor literal (un color, una medida, un número). | `primitive.color.slate.900` = `oklch(20.8% 0.042 265.755)` |
| **semantic** | El significado: dice *para qué* se usa un valor («texto principal», «peligro»). | Un alias a un token **primitive**. | `semantic.color.text.neutral.default.default` = `{primitive.color.slate.900}` |
| **component** | Una decisión propia de un componente concreto, cuando hace falta. | Un alias a un token **semantic**. | `component.button.color.background.primary.default.hover` = `{semantic.color.background.brand.default.hover}` |

Un **alias** es un token que apunta a otro en vez de guardar un valor, como una variable de Figma enlazada a otra variable.

### Las reglas

- **Solo los `primitive` tienen valores literales.** Un token `semantic` o `component` nunca lleva un color, una medida ni un número escrito: siempre es un alias.
- **Cada nivel apunta solo al de abajo:** `semantic` → `primitive` y `component` → `semantic`.
- **No se salta ningún nivel.** Un token `component` nunca apunta a un `primitive`.
- **No se apunta hacia arriba ni de lado.** Un `primitive` no apunta a nada, y un `semantic` no apunta a otro `semantic`.
- **Los componentes de `src/components` no usan `primitive`** (principio 1 del ADR-001). Usan tokens `semantic` o, si existen, sus tokens `component`.
- **Los tokens `component` son opcionales.** Solo se crean cuando un componente necesita una decisión que no cubre ningún `semantic`, o cuando conviene poder cambiarlo sin tocar el resto. Si un `semantic` ya sirve, el componente lo usa directamente.

### Dónde va cada nivel en `tokens.json`

Cada nivel es un grupo en la raíz del archivo, y la ruta de un token empieza siempre por su nivel:

```text
{
  "primitive": { … },
  "semantic": { … },
  "component": { … }
}
```

## 2. Cómo se nombran los tokens de color

Esta fórmula es solo para los de color. Los demás tipos están en [Cómo se nombran los demás tokens semantic](#3-cómo-se-nombran-los-demás-tokens-semantic).

### Nivel primitive

El nombre es la escala y el tono: `primitive.color.[escala].[tono]`. Por ejemplo, `primitive.color.brand.800` o `primitive.color.red.50`. Las escalas van de 50 (el más claro) a 950 (el más oscuro).

### Nivel semantic: la fórmula

Los tokens `semantic` de color se nombran con esta fórmula de cinco piezas, siempre en este orden:

```text
[category].[element].[role].[modifier].[state]
```

| Pieza | Qué dice | Valores |
|---|---|---|
| **category** | El tipo de token. | `color` |
| **element** | Qué parte de la interfaz se pinta. | `text`, `icon`, `background`, `border` |
| **role** | Qué significa. | `neutral`, `brand`, `info`, `success`, `warning`, `error`; en `border`, también `focus` |
| **modifier** | La intensidad o la variante dentro de ese significado. | `default`, `subtle`, `strong`, `inverted` |
| **state** | El estado de interacción. | `default`, `hover`, `pressed`, `disabled` |

**Las cinco piezas se escriben siempre.** Si no hay una intensidad o un estado especial, se pone `default`: `color.text.neutral.default.default`. En el formato de tokens, un nombre no puede ser a la vez un token y un grupo, así que sin esta regla no podrían existir a la vez `color.text.neutral` y `color.text.neutral.subtle`.

Qué significa cada valor:

- **element**
  - `text`: el color de las letras.
  - `icon`: el color de los iconos.
  - `background`: el fondo de una superficie o de un control.
  - `border`: el borde de una superficie o de un control.
- **role**
  - `neutral`: lo general, sin un significado especial (textos, fondos y bordes de siempre). Apunta a `slate`.
  - `brand`: la marca de Stead y las acciones principales. Apunta a `brand`.
  - `error`: errores y acciones que borran o no se pueden deshacer. Apunta a `red`.
  - `warning`: avisos que piden atención. Apunta a `orange`.
  - `success`: algo ha ido bien o está al día. Apunta a `green`.
  - `info`: información útil que no pide hacer nada, como una cita confirmada. Apunta a `blue`.
  - `focus`: el indicador de foco, el borde que señala dónde está el teclado. Solo existe en `border`. Apunta a `brand`.
- **modifier**
  - `default`: el uso normal.
  - `subtle`: más suave (por ejemplo, un fondo claro detrás de un aviso o un texto secundario).
  - `strong`: más marcado (por ejemplo, el borde de un campo de texto).
  - `inverted`: lo contrario de lo normal. En `background` es un fondo oscuro; en `text` e `icon`, el color claro que va encima del fondo intenso de su mismo role.
- **state**
  - `default`: en reposo.
  - `hover`: con el ratón encima.
  - `pressed`: mientras se pulsa.
  - `disabled`: desactivado.

Algunos ejemplos. Están todos en la página Fundamentos/Semánticos de Storybook:

| Token | Para qué sirve | Apunta a |
|---|---|---|
| `semantic.color.text.neutral.default.default` | El texto principal. | `{primitive.color.slate.900}` |
| `semantic.color.text.neutral.subtle.default` | El texto secundario. | `{primitive.color.slate.600}` |
| `semantic.color.background.brand.default.default` | El fondo del botón principal. | `{primitive.color.brand.800}` |
| `semantic.color.background.brand.default.hover` | El mismo fondo con el ratón encima. | `{primitive.color.brand.900}` |
| `semantic.color.background.error.subtle.default` | El fondo claro de un mensaje de error. | `{primitive.color.red.50}` |
| `semantic.color.border.error.default.default` | El borde de un campo con error. | `{primitive.color.red.700}` |
| `semantic.color.text.neutral.inverted.default` | El texto encima del fondo oscuro. | `{primitive.color.slate.50}` |

### Si falta un valor

Las listas de valores de la tabla son las únicas que se usan. Si necesitas uno nuevo (por ejemplo, un role `accent`), no lo inventes en el token: añádelo primero a la tabla de este manual, con su explicación, en la misma PR. Así el vocabulario no se llena de sinónimos (`error` y `danger`, `muted` y `subtle`…). Aquí se usa siempre `error`.

### Nivel component

Se escribe el nombre del componente delante y después la misma fórmula. En el lugar del **role** va la variante del componente, con el nombre que tenga en su prop `variant`, aunque no coincida con el del role:

```text
component.[componente].[category].[element].[variante].[modifier].[state]
```

Por ejemplo: `component.button.color.background.primary.default.hover` = `{semantic.color.background.brand.default.hover}`.

- Si el componente no tiene variantes, como Input, en ese lugar se pone `default`.
- El nombre del componente va en minúsculas y, si tiene varias palabras, separado por guiones (`date-picker`).

## 3. Cómo se nombran los demás tokens semantic

| Tipo | Nombre | Valores |
|---|---|---|
| Tipografía | `typography.[estilo].[propiedad]` | Estilo: `display`, `heading`, `title`, `body`, `label`, `caption`. Propiedad: `font-size`, `line-height`, `font-weight` |
| Espaciado | `space.[talla]` | `none`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl` |
| Radio | `radius.[talla]` | `none`, `sm`, `md`, `lg`, `xl`, `full` |
| Grosor de borde | `border-width.[uso]` | `default`, `strong`, `focus` |
| Sombra | `elevation.[talla]` | `sm`, `md`, `lg` |

- **`line-height` siempre es un alias a la escala `line-height`,** nunca una proporción como 1,5.
- **Cada sombra se monta con piezas:** su `$value` reúne un alias por cada parte (`offsetX`, `offsetY`, `blur`, `spread` y `color`). El formato obliga a poner las cinco.
- **No hay tokens de layout.**

## 4. El formato DTCG

DTCG es el [formato estándar de tokens](https://www.designtokens.org/), que pueden leer distintas herramientas. Lo que empieza por `$` es del formato; lo demás son nombres nuestros, y no pueden empezar por `$` ni llevar `.`, `{` o `}`.

| Propiedad | Dónde va | Qué es |
|---|---|---|
| `$value` | En cada token | El valor literal si es `primitive`; un alias si es `semantic` o `component`. |
| `$description` | En cada token | Una frase que dice qué es o para qué se usa. |
| `$type` | En el grupo | El tipo de valor: `color`, `dimension`, `fontFamily`, `fontWeight`, `shadow`… Lo heredan los tokens de dentro, así que no se repite en cada uno. La excepción es `typography`: cada estilo mezcla medidas y pesos, así que va en cada token. |

Un alias se escribe entre llaves, con la ruta completa del token desde su nivel: `{ruta.del.token}`.

Así se escribe el fondo del botón principal en los tres niveles:

```json
{
  "primitive": {
    "color": {
      "$type": "color",
      "brand": {
        "800": {
          "$value": {
            "colorSpace": "oklch",
            "components": [0.451, 0.0845, 223.789],
            "hex": "#005F78"
          },
          "$description": "Petróleo de Stead. Es el tono del que parte la escala de marca."
        }
      }
    }
  },
  "semantic": {
    "color": {
      "$type": "color",
      "background": {
        "brand": {
          "default": {
            "default": {
              "$value": "{primitive.color.brand.800}",
              "$description": "Fondo de la acción principal, como el botón para marcar una toma."
            }
          }
        }
      }
    }
  },
  "component": {
    "button": {
      "color": {
        "$type": "color",
        "background": {
          "primary": {
            "default": {
              "default": {
                "$value": "{semantic.color.background.brand.default.default}",
                "$description": "Fondo del botón principal."
              }
            }
          }
        }
      }
    }
  }
}
```

**Pendiente:** los tokens `primitive` actuales todavía no tienen `$description`.

## 5. Lista de comprobación para un token nuevo

Antes de abrir la PR, comprueba que:

- [ ] El token está en el nivel que le toca (`primitive`, `semantic` o `component`).
- [ ] Si es `primitive`, tiene un valor literal. Si es `semantic` o `component`, es un alias al nivel de justo debajo (en las sombras, un alias por pieza), y el token al que apunta existe.
- [ ] Si es `semantic` o `component` de color, su nombre sigue la fórmula con las cinco piezas, y cada pieza usa un valor de las tablas (o la PR añade el valor nuevo a este manual).
- [ ] Tiene `$value` y `$description`, y la descripción explica para qué sirve.
- [ ] Su grupo tiene `$type` (en `typography`, cada token) y coincide con el del token al que apunta.
- [ ] El alias está escrito como `{ruta.del.token}`, con la ruta completa desde el nivel.
- [ ] Ningún otro token significa lo mismo (principio 3 del ADR-001).
- [ ] Si es `component`, hace falta de verdad: ningún `semantic` cubre ya ese caso, o conviene poder cambiarlo por separado.
- [ ] Si combina texto y fondo, cumple el contraste de WCAG 2.2 AA (4,5:1 para texto; 3:1 para texto grande, bordes de controles, iconos con significado y foco).
