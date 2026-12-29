# Cómo se construye un token

Este es el manual para crear o cambiar un token de Stead DS. Todo token nuevo sigue estas reglas, para que cualquiera, persona o agente de IA, pueda encontrarlo y entenderlo.

> **Token:** un valor visual con nombre propio (un color, un espacio, un radio…) que se define una sola vez y se usa en todas partes, como una variable de Figma. Si cambia el token, cambia todo lo que lo usa.

Todos los tokens viven en un único archivo, [`tokens.json`](tokens.json), tal como decide el [ADR-001](../docs/adr/001-alcance.md). Nunca se escribe un valor visual directamente en el código.

**Hoy `tokens.json` solo tiene el nivel `primitive`.** Los tokens `semantic` y `component` de este manual son ejemplos: todavía no existen.

## 1. Los tres niveles

Los tokens se organizan en tres niveles, como pisos de un edificio. Cada piso **solo se apoya en el de justo debajo**.

| Nivel | Para qué sirve | Su valor es… | Ejemplo |
|---|---|---|---|
| **primitive** | La paleta en bruto: todos los valores disponibles, sin decir para qué sirven. | Un valor literal (un color, una medida, un número). | `primitive.color.slate.900` = `oklch(20.8% 0.042 265.755)` |
| **semantic** | El significado: dice *para qué* se usa un valor («texto principal», «peligro»). | Un alias a un token **primitive**. | `semantic.color.text.neutral.default.default` = `{primitive.color.slate.900}` |
| **component** | Una decisión propia de un componente concreto, cuando hace falta. | Un alias a un token **semantic**. | `component.button.color.background.primary.default.hover` = `{semantic.color.background.brand.strong.hover}` |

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

Esta fórmula es solo para los de color. Los nombres `semantic` y `component` de los demás tipos (espaciado, texto, sombras…) se decidirán, y se añadirán aquí, antes de crearlos.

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
| **element** | Qué parte de la interfaz se pinta. | `text`, `icon`, `background`, `border`, `focus` |
| **role** | Qué significa. | `neutral`, `brand`, `danger`, `warning`, `success`, `info` |
| **modifier** | La intensidad o la variante dentro de ese significado. | `default`, `subtle`, `strong`, `inverse` |
| **state** | El estado de interacción. | `default`, `hover`, `pressed`, `disabled` |

**Las cinco piezas se escriben siempre.** Si no hay una intensidad o un estado especial, se pone `default`: `color.text.neutral.default.default`. En el formato de tokens, un nombre no puede ser a la vez un token y un grupo, así que sin esta regla no podrían existir a la vez `color.text.neutral` y `color.text.neutral.subtle`.

Qué significa cada valor:

- **element**
  - `text`: el color de las letras.
  - `icon`: el color de los iconos.
  - `background`: el fondo de una superficie o de un control.
  - `border`: el borde de una superficie o de un control.
  - `focus`: el indicador de foco, el borde que señala dónde está el teclado.
- **role**
  - `neutral`: lo general, sin un significado especial (textos, fondos y bordes de siempre). Apunta a `slate`.
  - `brand`: la marca de Stead y las acciones principales. Apunta a `brand`.
  - `danger`: errores y acciones que borran o no se pueden deshacer. Apunta a `red`.
  - `warning`: avisos que piden atención. Apunta a `orange`.
  - `success`: algo ha ido bien o está al día. Apunta a `green`.
  - `info`: información útil que no pide hacer nada, como una cita confirmada. Apunta a `blue`.
- **modifier**
  - `default`: el uso normal.
  - `subtle`: más suave (por ejemplo, un fondo claro detrás de un aviso o un texto secundario).
  - `strong`: más intenso (por ejemplo, el fondo de un botón principal).
  - `inverse`: para usar encima de un fondo oscuro o de color intenso.
- **state**
  - `default`: en reposo.
  - `hover`: con el ratón encima.
  - `pressed`: mientras se pulsa.
  - `disabled`: desactivado.

Algunos ejemplos:

| Token | Para qué sirve | Apunta a |
|---|---|---|
| `semantic.color.text.neutral.default.default` | El texto principal. | `{primitive.color.slate.900}` |
| `semantic.color.text.neutral.subtle.default` | El texto secundario. | `{primitive.color.slate.600}` |
| `semantic.color.background.brand.strong.default` | El fondo del botón principal. | `{primitive.color.brand.800}` |
| `semantic.color.background.brand.strong.hover` | El mismo fondo con el ratón encima. | `{primitive.color.brand.900}` |
| `semantic.color.background.danger.subtle.default` | El fondo claro de un mensaje de error. | `{primitive.color.red.50}` |
| `semantic.color.border.danger.default.default` | El borde de un campo con error. | `{primitive.color.red.700}` |
| `semantic.color.text.neutral.inverse.default` | El texto encima de un fondo oscuro o de marca. | `{primitive.color.slate.50}` |

Estos ejemplos enseñan la estructura. Los valores definitivos se decidirán al crear la capa `semantic` y se comprobarán con el contraste que pide WCAG 2.2 AA.

### Si falta un valor

Las listas de valores de la tabla son las únicas que se usan. Si necesitas uno nuevo (por ejemplo, un role `accent`), no lo inventes en el token: añádelo primero a la tabla de este manual, con su explicación, en la misma PR. Así el vocabulario no se llena de sinónimos (`error` y `danger`, `muted` y `subtle`…).

### Nivel component

Se escribe el nombre del componente delante y después la misma fórmula. En el lugar del **role** va la variante del componente, con el nombre que tenga en su prop `variant`:

```text
component.[componente].[category].[element].[variante].[modifier].[state]
```

Por ejemplo: `component.button.color.background.primary.default.hover` = `{semantic.color.background.brand.strong.hover}`.

- Si el componente no tiene variantes, como Input, en ese lugar se pone `default`.
- El nombre del componente va en minúsculas y, si tiene varias palabras, separado por guiones (`date-picker`).

## 3. El formato DTCG

DTCG es el [formato estándar de tokens](https://www.designtokens.org/), que pueden leer distintas herramientas. Lo que empieza por `$` es del formato; lo demás son nombres nuestros, y no pueden empezar por `$` ni llevar `.`, `{` o `}`.

| Propiedad | Dónde va | Qué es |
|---|---|---|
| `$value` | En cada token | El valor literal si es `primitive`; un alias si es `semantic` o `component`. |
| `$description` | En cada token | Una frase que dice qué es o para qué se usa. |
| `$type` | En el grupo | El tipo de valor: `color`, `dimension`, `fontFamily`, `fontWeight`… Lo heredan los tokens de dentro, así que no se repite en cada uno. |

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
          "strong": {
            "default": {
              "$value": "{primitive.color.brand.800}",
              "$description": "Fondo de la acción principal."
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
                "$value": "{semantic.color.background.brand.strong.default}",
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

## 4. Lista de comprobación para un token nuevo

Antes de abrir la PR, comprueba que:

- [ ] El token está en el nivel que le toca (`primitive`, `semantic` o `component`).
- [ ] Si es `primitive`, tiene un valor literal. Si es `semantic` o `component`, es un alias al nivel de justo debajo, y el token al que apunta existe.
- [ ] Si es `semantic` o `component` de color, su nombre sigue la fórmula con las cinco piezas, y cada pieza usa un valor de las tablas (o la PR añade el valor nuevo a este manual).
- [ ] Tiene `$value` y `$description`, y la descripción explica para qué sirve.
- [ ] Su grupo tiene `$type` y coincide con el del token al que apunta.
- [ ] El alias está escrito como `{ruta.del.token}`, con la ruta completa desde el nivel.
- [ ] Ningún otro token significa lo mismo (principio 3 del ADR-001).
- [ ] Si es `component`, hace falta de verdad: ningún `semantic` cubre ya ese caso, o conviene poder cambiarlo por separado.
- [ ] Si combina texto y fondo, cumple el contraste de WCAG 2.2 AA (4,5:1 para texto; 3:1 para texto grande, bordes de controles, iconos con significado y foco).
