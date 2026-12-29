# Cómo se construye un token

Este es el manual de los tokens de Stead DS. Todo token nuevo sigue esta estructura, lo cree una persona o un agente de IA.

Los tokens viven en [`tokens.json`](tokens.json). Un token es un valor de diseño guardado con nombre, como una variable de Figma.

> **Estado:** hoy `tokens.json` solo tiene el nivel `primitive`, y a sus tokens les falta la `$description`. Los ejemplos de `semantic` y `component` enseñan cómo se escriben; esos tokens todavía no existen.

## 1. Los tres niveles

| Nivel | Qué responde | Ejemplo | Su `$value` es |
|---|---|---|---|
| `primitive` | Qué valor es | `primitive.color.brand.800` | Un valor: el petróleo `#005F78` |
| `semantic` | Para qué sirve | `semantic.color.background.brand` | Un alias a un `primitive` |
| `component` | Qué parte de un componente lo usa | `component.button.color.background.brand` | Un alias a un `semantic` |

Un **alias** es un token que apunta a otro en vez de guardar un valor, como una variable de Figma enlazada a otra variable.

**Cada nivel solo apunta al de abajo:**

```text
component  →  semantic  →  primitive  →  valor
```

- `primitive` es el único nivel que guarda valores. No apunta a nadie.
- `semantic` solo apunta a `primitive`. Nunca guarda un valor ni apunta a otro `semantic`.
- `component` solo apunta a `semantic`. Nunca guarda un valor ni se salta un nivel para apuntar a `primitive`.

Así, si cambia el color de marca, se cambia a qué apunta un `semantic` y cambian todos los componentes que lo usan.

## 2. Cómo se nombran los de color

Los tokens de color de los niveles `semantic` y `component` siguen esta fórmula:

```text
[category].[element].[role].[modifier].[state]
```

| Parte | Qué responde | Ejemplos |
|---|---|---|
| `category` | Qué tipo de valor es | `color` |
| `element` | Qué se pinta | `background`, `text`, `border`, `icon` |
| `role` | Qué comunica | `brand`, `neutral`, `info`, `success`, `warning`, `danger` |
| `modifier` | Con qué intensidad | `subtle`, `bold` |
| `state` | En qué momento | `hover`, `active`, `focus`, `disabled` |

- **El orden no cambia nunca.**
- **`modifier` y `state` se ponen solo si hacen falta.** Sin `state`, el token es el del estado normal.
- **El nombre dice para qué se usa, no cómo se ve:** `background.brand`, no `background.petroleo`.
- **En inglés y en minúsculas.** Dentro de un nombre no puede haber `.`, `{` ni `}`, y no puede empezar por `$`.
- **Antes de crear un nombre, se busca si ya hay uno que signifique lo mismo.** Si lo hay, se usa ese.

Delante de la fórmula va el nivel. En `component` va también el nombre del componente:

| Token | Se lee |
|---|---|
| `semantic.color.background.brand` | Fondo de marca |
| `semantic.color.background.danger.subtle` | Fondo de peligro, suave |
| `semantic.color.background.brand.hover` | Fondo de marca, con el cursor encima |
| `component.button.color.background.brand.hover` | Fondo de marca del botón, con el cursor encima |

Los `primitive` de color no siguen la fórmula: se llaman por su escala y su tono, como `primitive.color.brand.800`.

## 3. Cómo se escribe: el formato DTCG

DTCG es el [formato estándar de tokens](https://www.designtokens.org/), que pueden leer distintas herramientas. Lo que empieza por `$` es del formato; lo demás son nombres nuestros.

| Propiedad | Dónde va | Qué es |
|---|---|---|
| `$value` | En cada token | El valor, o el alias si es `semantic` o `component` |
| `$description` | En cada token | Una frase que dice qué es o para qué se usa |
| `$type` | En el grupo, no en cada token | El tipo de valor: `color`, `dimension`, `fontFamily`, `fontWeight`… Lo heredan todos los tokens del grupo |

Un **alias** se escribe entre llaves, con la ruta completa del token desde el nivel: `{ruta.del.token}`.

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
          "$value": "{primitive.color.brand.800}",
          "$description": "Fondo de la acción principal."
        }
      }
    }
  },
  "component": {
    "button": {
      "color": {
        "$type": "color",
        "background": {
          "brand": {
            "$value": "{semantic.color.background.brand}",
            "$description": "Fondo del botón principal."
          }
        }
      }
    }
  }
}
```

### Cuando un token también tiene estados

En DTCG, un token no puede contener otros tokens. Si además de `background.brand` hace falta `background.brand.hover`, `brand` pasa a ser un grupo y su valor normal se guarda en `$root`, el nombre que el formato reserva para eso:

```json
{
  "brand": {
    "$root": {
      "$value": "{primitive.color.brand.800}",
      "$description": "Fondo de la acción principal."
    },
    "hover": {
      "$value": "{primitive.color.brand.900}",
      "$description": "Fondo de la acción principal con el cursor encima."
    }
  }
}
```

El alias al valor normal lleva entonces `$root` al final: `{semantic.color.background.brand.$root}`. Al hacer este cambio hay que actualizar los alias que ya apuntaban a `brand`.

## 4. Antes de añadir un token

- [ ] Está en el nivel que le toca: valor, uso o componente.
- [ ] Solo apunta al nivel de abajo, y el token al que apunta existe.
- [ ] Si es un color `semantic` o `component`, su nombre sigue la fórmula.
- [ ] Tiene `$value` y `$description`, y su grupo tiene `$type`.
- [ ] Ningún otro token significa lo mismo.
