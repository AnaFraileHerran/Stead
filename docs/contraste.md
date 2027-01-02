<!-- Generado por scripts/contrast.mjs a partir de tokens/contrast-pairs.json y tokens/tokens.json. No lo edites a mano: ejecuta npm run contrast. -->

# Contraste de los colores

El contraste de cada color con todos los fondos sobre los que puede ir, según las reglas de [`tokens/contrast-pairs.json`](../tokens/contrast-pairs.json). Los mínimos son los de la [guía de accesibilidad](accesibilidad.md#1-contraste).

## Resumen

| Regla | Mínimo | Parejas | Pasan | No pasan | La más justa |
|---|---|---|---|---|---|
| Texto normal sobre fondos claros | 4,5:1 | 96 | 96 | 0 | 5,79:1 |
| Texto inverted sobre fondos fuertes | 4,5:1 | 60 | 60 | 0 | 4,52:1 |
| Bordes sobre fondos claros | 3:1 | 84 | 84 | 0 | 3,86:1 |
| Iconos normales sobre fondos claros | 3:1 | 96 | 96 | 0 | 3,86:1 |
| Iconos inverted sobre fondos fuertes | 3:1 | 60 | 60 | 0 | 4,52:1 |
| **Total** | | **396** | **396** | **0** | |

## Colores que no se miden

`color.background.neutral.overlay.default`. Es transparente y no lleva nada encima: solo oscurece la pantalla que queda detrás de un diálogo.

## Parejas que no pasan

Ninguna.

## Todas las parejas

### Texto normal sobre fondos claros

| Color | Fondo | Primitivos | Contraste | Mínimo | |
|---|---|---|---|---|---|
| `color.text.neutral.default.default` | `color.background.neutral.default.default` | `slate.900` sobre `slate.50` | 17,04:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.default` | `color.background.neutral.default.hover` | `slate.900` sobre `slate.100` | 16,28:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.default` | `color.background.neutral.default.pressed` | `slate.900` sobre `slate.200` | 14,46:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.default` | `color.background.neutral.default.disabled` | `slate.900` sobre `slate.100` | 16,28:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.default` | `color.background.neutral.subtle.default` | `slate.900` sobre `slate.100` | 16,28:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.default` | `color.background.neutral.strong.default` | `slate.900` sobre `slate.200` | 14,46:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.default` | `color.background.neutral.raised.default` | `slate.900` sobre `white` | 17,83:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.default` | `color.background.brand.subtle.default` | `slate.900` sobre `brand.50` | 16,94:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.default` | `color.background.info.subtle.default` | `slate.900` sobre `blue.50` | 16,38:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.default` | `color.background.success.subtle.default` | `slate.900` sobre `green.50` | 17,03:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.default` | `color.background.warning.subtle.default` | `slate.900` sobre `orange.50` | 16,79:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.default` | `color.background.error.subtle.default` | `slate.900` sobre `red.50` | 16,30:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.disabled` | `color.background.neutral.default.default` | `slate.600` sobre `slate.50` | 7,25:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.disabled` | `color.background.neutral.default.hover` | `slate.600` sobre `slate.100` | 6,92:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.disabled` | `color.background.neutral.default.pressed` | `slate.600` sobre `slate.200` | 6,15:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.disabled` | `color.background.neutral.default.disabled` | `slate.600` sobre `slate.100` | 6,92:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.disabled` | `color.background.neutral.subtle.default` | `slate.600` sobre `slate.100` | 6,92:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.disabled` | `color.background.neutral.strong.default` | `slate.600` sobre `slate.200` | 6,15:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.disabled` | `color.background.neutral.raised.default` | `slate.600` sobre `white` | 7,58:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.disabled` | `color.background.brand.subtle.default` | `slate.600` sobre `brand.50` | 7,20:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.disabled` | `color.background.info.subtle.default` | `slate.600` sobre `blue.50` | 6,97:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.disabled` | `color.background.success.subtle.default` | `slate.600` sobre `green.50` | 7,25:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.disabled` | `color.background.warning.subtle.default` | `slate.600` sobre `orange.50` | 7,14:1 | 4,5:1 | ✅ |
| `color.text.neutral.default.disabled` | `color.background.error.subtle.default` | `slate.600` sobre `red.50` | 6,93:1 | 4,5:1 | ✅ |
| `color.text.neutral.subtle.default` | `color.background.neutral.default.default` | `slate.600` sobre `slate.50` | 7,25:1 | 4,5:1 | ✅ |
| `color.text.neutral.subtle.default` | `color.background.neutral.default.hover` | `slate.600` sobre `slate.100` | 6,92:1 | 4,5:1 | ✅ |
| `color.text.neutral.subtle.default` | `color.background.neutral.default.pressed` | `slate.600` sobre `slate.200` | 6,15:1 | 4,5:1 | ✅ |
| `color.text.neutral.subtle.default` | `color.background.neutral.default.disabled` | `slate.600` sobre `slate.100` | 6,92:1 | 4,5:1 | ✅ |
| `color.text.neutral.subtle.default` | `color.background.neutral.subtle.default` | `slate.600` sobre `slate.100` | 6,92:1 | 4,5:1 | ✅ |
| `color.text.neutral.subtle.default` | `color.background.neutral.strong.default` | `slate.600` sobre `slate.200` | 6,15:1 | 4,5:1 | ✅ |
| `color.text.neutral.subtle.default` | `color.background.neutral.raised.default` | `slate.600` sobre `white` | 7,58:1 | 4,5:1 | ✅ |
| `color.text.neutral.subtle.default` | `color.background.brand.subtle.default` | `slate.600` sobre `brand.50` | 7,20:1 | 4,5:1 | ✅ |
| `color.text.neutral.subtle.default` | `color.background.info.subtle.default` | `slate.600` sobre `blue.50` | 6,97:1 | 4,5:1 | ✅ |
| `color.text.neutral.subtle.default` | `color.background.success.subtle.default` | `slate.600` sobre `green.50` | 7,25:1 | 4,5:1 | ✅ |
| `color.text.neutral.subtle.default` | `color.background.warning.subtle.default` | `slate.600` sobre `orange.50` | 7,14:1 | 4,5:1 | ✅ |
| `color.text.neutral.subtle.default` | `color.background.error.subtle.default` | `slate.600` sobre `red.50` | 6,93:1 | 4,5:1 | ✅ |
| `color.text.brand.default.default` | `color.background.neutral.default.default` | `brand.800` sobre `slate.50` | 6,90:1 | 4,5:1 | ✅ |
| `color.text.brand.default.default` | `color.background.neutral.default.hover` | `brand.800` sobre `slate.100` | 6,59:1 | 4,5:1 | ✅ |
| `color.text.brand.default.default` | `color.background.neutral.default.pressed` | `brand.800` sobre `slate.200` | 5,86:1 | 4,5:1 | ✅ |
| `color.text.brand.default.default` | `color.background.neutral.default.disabled` | `brand.800` sobre `slate.100` | 6,59:1 | 4,5:1 | ✅ |
| `color.text.brand.default.default` | `color.background.neutral.subtle.default` | `brand.800` sobre `slate.100` | 6,59:1 | 4,5:1 | ✅ |
| `color.text.brand.default.default` | `color.background.neutral.strong.default` | `brand.800` sobre `slate.200` | 5,86:1 | 4,5:1 | ✅ |
| `color.text.brand.default.default` | `color.background.neutral.raised.default` | `brand.800` sobre `white` | 7,22:1 | 4,5:1 | ✅ |
| `color.text.brand.default.default` | `color.background.brand.subtle.default` | `brand.800` sobre `brand.50` | 6,86:1 | 4,5:1 | ✅ |
| `color.text.brand.default.default` | `color.background.info.subtle.default` | `brand.800` sobre `blue.50` | 6,64:1 | 4,5:1 | ✅ |
| `color.text.brand.default.default` | `color.background.success.subtle.default` | `brand.800` sobre `green.50` | 6,90:1 | 4,5:1 | ✅ |
| `color.text.brand.default.default` | `color.background.warning.subtle.default` | `brand.800` sobre `orange.50` | 6,80:1 | 4,5:1 | ✅ |
| `color.text.brand.default.default` | `color.background.error.subtle.default` | `brand.800` sobre `red.50` | 6,60:1 | 4,5:1 | ✅ |
| `color.text.info.default.default` | `color.background.neutral.default.default` | `blue.800` sobre `slate.50` | 8,43:1 | 4,5:1 | ✅ |
| `color.text.info.default.default` | `color.background.neutral.default.hover` | `blue.800` sobre `slate.100` | 8,05:1 | 4,5:1 | ✅ |
| `color.text.info.default.default` | `color.background.neutral.default.pressed` | `blue.800` sobre `slate.200` | 7,16:1 | 4,5:1 | ✅ |
| `color.text.info.default.default` | `color.background.neutral.default.disabled` | `blue.800` sobre `slate.100` | 8,05:1 | 4,5:1 | ✅ |
| `color.text.info.default.default` | `color.background.neutral.subtle.default` | `blue.800` sobre `slate.100` | 8,05:1 | 4,5:1 | ✅ |
| `color.text.info.default.default` | `color.background.neutral.strong.default` | `blue.800` sobre `slate.200` | 7,16:1 | 4,5:1 | ✅ |
| `color.text.info.default.default` | `color.background.neutral.raised.default` | `blue.800` sobre `white` | 8,82:1 | 4,5:1 | ✅ |
| `color.text.info.default.default` | `color.background.brand.subtle.default` | `blue.800` sobre `brand.50` | 8,38:1 | 4,5:1 | ✅ |
| `color.text.info.default.default` | `color.background.info.subtle.default` | `blue.800` sobre `blue.50` | 8,11:1 | 4,5:1 | ✅ |
| `color.text.info.default.default` | `color.background.success.subtle.default` | `blue.800` sobre `green.50` | 8,43:1 | 4,5:1 | ✅ |
| `color.text.info.default.default` | `color.background.warning.subtle.default` | `blue.800` sobre `orange.50` | 8,31:1 | 4,5:1 | ✅ |
| `color.text.info.default.default` | `color.background.error.subtle.default` | `blue.800` sobre `red.50` | 8,07:1 | 4,5:1 | ✅ |
| `color.text.success.default.default` | `color.background.neutral.default.default` | `green.800` sobre `slate.50` | 6,82:1 | 4,5:1 | ✅ |
| `color.text.success.default.default` | `color.background.neutral.default.hover` | `green.800` sobre `slate.100` | 6,51:1 | 4,5:1 | ✅ |
| `color.text.success.default.default` | `color.background.neutral.default.pressed` | `green.800` sobre `slate.200` | 5,79:1 | 4,5:1 | ✅ |
| `color.text.success.default.default` | `color.background.neutral.default.disabled` | `green.800` sobre `slate.100` | 6,51:1 | 4,5:1 | ✅ |
| `color.text.success.default.default` | `color.background.neutral.subtle.default` | `green.800` sobre `slate.100` | 6,51:1 | 4,5:1 | ✅ |
| `color.text.success.default.default` | `color.background.neutral.strong.default` | `green.800` sobre `slate.200` | 5,79:1 | 4,5:1 | ✅ |
| `color.text.success.default.default` | `color.background.neutral.raised.default` | `green.800` sobre `white` | 7,13:1 | 4,5:1 | ✅ |
| `color.text.success.default.default` | `color.background.brand.subtle.default` | `green.800` sobre `brand.50` | 6,77:1 | 4,5:1 | ✅ |
| `color.text.success.default.default` | `color.background.info.subtle.default` | `green.800` sobre `blue.50` | 6,55:1 | 4,5:1 | ✅ |
| `color.text.success.default.default` | `color.background.success.subtle.default` | `green.800` sobre `green.50` | 6,81:1 | 4,5:1 | ✅ |
| `color.text.success.default.default` | `color.background.warning.subtle.default` | `green.800` sobre `orange.50` | 6,72:1 | 4,5:1 | ✅ |
| `color.text.success.default.default` | `color.background.error.subtle.default` | `green.800` sobre `red.50` | 6,52:1 | 4,5:1 | ✅ |
| `color.text.warning.default.default` | `color.background.neutral.default.default` | `orange.800` sobre `slate.50` | 7,04:1 | 4,5:1 | ✅ |
| `color.text.warning.default.default` | `color.background.neutral.default.hover` | `orange.800` sobre `slate.100` | 6,73:1 | 4,5:1 | ✅ |
| `color.text.warning.default.default` | `color.background.neutral.default.pressed` | `orange.800` sobre `slate.200` | 5,98:1 | 4,5:1 | ✅ |
| `color.text.warning.default.default` | `color.background.neutral.default.disabled` | `orange.800` sobre `slate.100` | 6,73:1 | 4,5:1 | ✅ |
| `color.text.warning.default.default` | `color.background.neutral.subtle.default` | `orange.800` sobre `slate.100` | 6,73:1 | 4,5:1 | ✅ |
| `color.text.warning.default.default` | `color.background.neutral.strong.default` | `orange.800` sobre `slate.200` | 5,98:1 | 4,5:1 | ✅ |
| `color.text.warning.default.default` | `color.background.neutral.raised.default` | `orange.800` sobre `white` | 7,37:1 | 4,5:1 | ✅ |
| `color.text.warning.default.default` | `color.background.brand.subtle.default` | `orange.800` sobre `brand.50` | 7,00:1 | 4,5:1 | ✅ |
| `color.text.warning.default.default` | `color.background.info.subtle.default` | `orange.800` sobre `blue.50` | 6,77:1 | 4,5:1 | ✅ |
| `color.text.warning.default.default` | `color.background.success.subtle.default` | `orange.800` sobre `green.50` | 7,04:1 | 4,5:1 | ✅ |
| `color.text.warning.default.default` | `color.background.warning.subtle.default` | `orange.800` sobre `orange.50` | 6,94:1 | 4,5:1 | ✅ |
| `color.text.warning.default.default` | `color.background.error.subtle.default` | `orange.800` sobre `red.50` | 6,74:1 | 4,5:1 | ✅ |
| `color.text.error.default.default` | `color.background.neutral.default.default` | `red.800` sobre `slate.50` | 7,99:1 | 4,5:1 | ✅ |
| `color.text.error.default.default` | `color.background.neutral.default.hover` | `red.800` sobre `slate.100` | 7,63:1 | 4,5:1 | ✅ |
| `color.text.error.default.default` | `color.background.neutral.default.pressed` | `red.800` sobre `slate.200` | 6,78:1 | 4,5:1 | ✅ |
| `color.text.error.default.default` | `color.background.neutral.default.disabled` | `red.800` sobre `slate.100` | 7,63:1 | 4,5:1 | ✅ |
| `color.text.error.default.default` | `color.background.neutral.subtle.default` | `red.800` sobre `slate.100` | 7,63:1 | 4,5:1 | ✅ |
| `color.text.error.default.default` | `color.background.neutral.strong.default` | `red.800` sobre `slate.200` | 6,78:1 | 4,5:1 | ✅ |
| `color.text.error.default.default` | `color.background.neutral.raised.default` | `red.800` sobre `white` | 8,36:1 | 4,5:1 | ✅ |
| `color.text.error.default.default` | `color.background.brand.subtle.default` | `red.800` sobre `brand.50` | 7,94:1 | 4,5:1 | ✅ |
| `color.text.error.default.default` | `color.background.info.subtle.default` | `red.800` sobre `blue.50` | 7,68:1 | 4,5:1 | ✅ |
| `color.text.error.default.default` | `color.background.success.subtle.default` | `red.800` sobre `green.50` | 7,98:1 | 4,5:1 | ✅ |
| `color.text.error.default.default` | `color.background.warning.subtle.default` | `red.800` sobre `orange.50` | 7,87:1 | 4,5:1 | ✅ |
| `color.text.error.default.default` | `color.background.error.subtle.default` | `red.800` sobre `red.50` | 7,64:1 | 4,5:1 | ✅ |

### Texto inverted sobre fondos fuertes

| Color | Fondo | Primitivos | Contraste | Mínimo | |
|---|---|---|---|---|---|
| `color.text.neutral.inverted.default` | `color.background.neutral.inverted.default` | `slate.50` sobre `slate.900` | 17,04:1 | 4,5:1 | ✅ |
| `color.text.neutral.inverted.default` | `color.background.brand.default.default` | `slate.50` sobre `brand.800` | 6,90:1 | 4,5:1 | ✅ |
| `color.text.neutral.inverted.default` | `color.background.brand.default.hover` | `slate.50` sobre `brand.900` | 8,94:1 | 4,5:1 | ✅ |
| `color.text.neutral.inverted.default` | `color.background.brand.default.pressed` | `slate.50` sobre `brand.950` | 12,87:1 | 4,5:1 | ✅ |
| `color.text.neutral.inverted.default` | `color.background.info.default.default` | `slate.50` sobre `blue.700` | 6,53:1 | 4,5:1 | ✅ |
| `color.text.neutral.inverted.default` | `color.background.success.default.default` | `slate.50` sobre `green.700` | 4,73:1 | 4,5:1 | ✅ |
| `color.text.neutral.inverted.default` | `color.background.warning.default.default` | `slate.50` sobre `orange.700` | 4,99:1 | 4,5:1 | ✅ |
| `color.text.neutral.inverted.default` | `color.background.error.default.default` | `slate.50` sobre `red.700` | 6,14:1 | 4,5:1 | ✅ |
| `color.text.neutral.inverted.default` | `color.background.error.default.hover` | `slate.50` sobre `red.800` | 7,99:1 | 4,5:1 | ✅ |
| `color.text.neutral.inverted.default` | `color.background.error.default.pressed` | `slate.50` sobre `red.900` | 9,58:1 | 4,5:1 | ✅ |
| `color.text.brand.inverted.default` | `color.background.neutral.inverted.default` | `brand.50` sobre `slate.900` | 16,94:1 | 4,5:1 | ✅ |
| `color.text.brand.inverted.default` | `color.background.brand.default.default` | `brand.50` sobre `brand.800` | 6,86:1 | 4,5:1 | ✅ |
| `color.text.brand.inverted.default` | `color.background.brand.default.hover` | `brand.50` sobre `brand.900` | 8,88:1 | 4,5:1 | ✅ |
| `color.text.brand.inverted.default` | `color.background.brand.default.pressed` | `brand.50` sobre `brand.950` | 12,79:1 | 4,5:1 | ✅ |
| `color.text.brand.inverted.default` | `color.background.info.default.default` | `brand.50` sobre `blue.700` | 6,49:1 | 4,5:1 | ✅ |
| `color.text.brand.inverted.default` | `color.background.success.default.default` | `brand.50` sobre `green.700` | 4,70:1 | 4,5:1 | ✅ |
| `color.text.brand.inverted.default` | `color.background.warning.default.default` | `brand.50` sobre `orange.700` | 4,96:1 | 4,5:1 | ✅ |
| `color.text.brand.inverted.default` | `color.background.error.default.default` | `brand.50` sobre `red.700` | 6,10:1 | 4,5:1 | ✅ |
| `color.text.brand.inverted.default` | `color.background.error.default.hover` | `brand.50` sobre `red.800` | 7,94:1 | 4,5:1 | ✅ |
| `color.text.brand.inverted.default` | `color.background.error.default.pressed` | `brand.50` sobre `red.900` | 9,52:1 | 4,5:1 | ✅ |
| `color.text.info.inverted.default` | `color.background.neutral.inverted.default` | `blue.50` sobre `slate.900` | 16,38:1 | 4,5:1 | ✅ |
| `color.text.info.inverted.default` | `color.background.brand.default.default` | `blue.50` sobre `brand.800` | 6,64:1 | 4,5:1 | ✅ |
| `color.text.info.inverted.default` | `color.background.brand.default.hover` | `blue.50` sobre `brand.900` | 8,59:1 | 4,5:1 | ✅ |
| `color.text.info.inverted.default` | `color.background.brand.default.pressed` | `blue.50` sobre `brand.950` | 12,38:1 | 4,5:1 | ✅ |
| `color.text.info.inverted.default` | `color.background.info.default.default` | `blue.50` sobre `blue.700` | 6,28:1 | 4,5:1 | ✅ |
| `color.text.info.inverted.default` | `color.background.success.default.default` | `blue.50` sobre `green.700` | 4,54:1 | 4,5:1 | ✅ |
| `color.text.info.inverted.default` | `color.background.warning.default.default` | `blue.50` sobre `orange.700` | 4,80:1 | 4,5:1 | ✅ |
| `color.text.info.inverted.default` | `color.background.error.default.default` | `blue.50` sobre `red.700` | 5,90:1 | 4,5:1 | ✅ |
| `color.text.info.inverted.default` | `color.background.error.default.hover` | `blue.50` sobre `red.800` | 7,68:1 | 4,5:1 | ✅ |
| `color.text.info.inverted.default` | `color.background.error.default.pressed` | `blue.50` sobre `red.900` | 9,21:1 | 4,5:1 | ✅ |
| `color.text.success.inverted.default` | `color.background.neutral.inverted.default` | `green.50` sobre `slate.900` | 17,03:1 | 4,5:1 | ✅ |
| `color.text.success.inverted.default` | `color.background.brand.default.default` | `green.50` sobre `brand.800` | 6,90:1 | 4,5:1 | ✅ |
| `color.text.success.inverted.default` | `color.background.brand.default.hover` | `green.50` sobre `brand.900` | 8,93:1 | 4,5:1 | ✅ |
| `color.text.success.inverted.default` | `color.background.brand.default.pressed` | `green.50` sobre `brand.950` | 12,87:1 | 4,5:1 | ✅ |
| `color.text.success.inverted.default` | `color.background.info.default.default` | `green.50` sobre `blue.700` | 6,53:1 | 4,5:1 | ✅ |
| `color.text.success.inverted.default` | `color.background.success.default.default` | `green.50` sobre `green.700` | 4,72:1 | 4,5:1 | ✅ |
| `color.text.success.inverted.default` | `color.background.warning.default.default` | `green.50` sobre `orange.700` | 4,99:1 | 4,5:1 | ✅ |
| `color.text.success.inverted.default` | `color.background.error.default.default` | `green.50` sobre `red.700` | 6,13:1 | 4,5:1 | ✅ |
| `color.text.success.inverted.default` | `color.background.error.default.hover` | `green.50` sobre `red.800` | 7,98:1 | 4,5:1 | ✅ |
| `color.text.success.inverted.default` | `color.background.error.default.pressed` | `green.50` sobre `red.900` | 9,58:1 | 4,5:1 | ✅ |
| `color.text.warning.inverted.default` | `color.background.neutral.inverted.default` | `orange.50` sobre `slate.900` | 16,79:1 | 4,5:1 | ✅ |
| `color.text.warning.inverted.default` | `color.background.brand.default.default` | `orange.50` sobre `brand.800` | 6,80:1 | 4,5:1 | ✅ |
| `color.text.warning.inverted.default` | `color.background.brand.default.hover` | `orange.50` sobre `brand.900` | 8,81:1 | 4,5:1 | ✅ |
| `color.text.warning.inverted.default` | `color.background.brand.default.pressed` | `orange.50` sobre `brand.950` | 12,69:1 | 4,5:1 | ✅ |
| `color.text.warning.inverted.default` | `color.background.info.default.default` | `orange.50` sobre `blue.700` | 6,44:1 | 4,5:1 | ✅ |
| `color.text.warning.inverted.default` | `color.background.success.default.default` | `orange.50` sobre `green.700` | 4,66:1 | 4,5:1 | ✅ |
| `color.text.warning.inverted.default` | `color.background.warning.default.default` | `orange.50` sobre `orange.700` | 4,92:1 | 4,5:1 | ✅ |
| `color.text.warning.inverted.default` | `color.background.error.default.default` | `orange.50` sobre `red.700` | 6,05:1 | 4,5:1 | ✅ |
| `color.text.warning.inverted.default` | `color.background.error.default.hover` | `orange.50` sobre `red.800` | 7,87:1 | 4,5:1 | ✅ |
| `color.text.warning.inverted.default` | `color.background.error.default.pressed` | `orange.50` sobre `red.900` | 9,44:1 | 4,5:1 | ✅ |
| `color.text.error.inverted.default` | `color.background.neutral.inverted.default` | `red.50` sobre `slate.900` | 16,30:1 | 4,5:1 | ✅ |
| `color.text.error.inverted.default` | `color.background.brand.default.default` | `red.50` sobre `brand.800` | 6,60:1 | 4,5:1 | ✅ |
| `color.text.error.inverted.default` | `color.background.brand.default.hover` | `red.50` sobre `brand.900` | 8,55:1 | 4,5:1 | ✅ |
| `color.text.error.inverted.default` | `color.background.brand.default.pressed` | `red.50` sobre `brand.950` | 12,31:1 | 4,5:1 | ✅ |
| `color.text.error.inverted.default` | `color.background.info.default.default` | `red.50` sobre `blue.700` | 6,25:1 | 4,5:1 | ✅ |
| `color.text.error.inverted.default` | `color.background.success.default.default` | `red.50` sobre `green.700` | 4,52:1 | 4,5:1 | ✅ |
| `color.text.error.inverted.default` | `color.background.warning.default.default` | `red.50` sobre `orange.700` | 4,77:1 | 4,5:1 | ✅ |
| `color.text.error.inverted.default` | `color.background.error.default.default` | `red.50` sobre `red.700` | 5,87:1 | 4,5:1 | ✅ |
| `color.text.error.inverted.default` | `color.background.error.default.hover` | `red.50` sobre `red.800` | 7,64:1 | 4,5:1 | ✅ |
| `color.text.error.inverted.default` | `color.background.error.default.pressed` | `red.50` sobre `red.900` | 9,16:1 | 4,5:1 | ✅ |

### Bordes sobre fondos claros

No se miden `color.border.neutral.default.default`, `color.border.info.subtle.default`, `color.border.success.subtle.default`, `color.border.warning.subtle.default`, `color.border.error.subtle.default`. Son decorativos: separan o acompañan, pero no señalan un control.

| Color | Fondo | Primitivos | Contraste | Mínimo | |
|---|---|---|---|---|---|
| `color.border.neutral.strong.default` | `color.background.neutral.default.default` | `slate.500` sobre `slate.50` | 4,55:1 | 3:1 | ✅ |
| `color.border.neutral.strong.default` | `color.background.neutral.default.hover` | `slate.500` sobre `slate.100` | 4,35:1 | 3:1 | ✅ |
| `color.border.neutral.strong.default` | `color.background.neutral.default.pressed` | `slate.500` sobre `slate.200` | 3,86:1 | 3:1 | ✅ |
| `color.border.neutral.strong.default` | `color.background.neutral.default.disabled` | `slate.500` sobre `slate.100` | 4,35:1 | 3:1 | ✅ |
| `color.border.neutral.strong.default` | `color.background.neutral.subtle.default` | `slate.500` sobre `slate.100` | 4,35:1 | 3:1 | ✅ |
| `color.border.neutral.strong.default` | `color.background.neutral.strong.default` | `slate.500` sobre `slate.200` | 3,86:1 | 3:1 | ✅ |
| `color.border.neutral.strong.default` | `color.background.neutral.raised.default` | `slate.500` sobre `white` | 4,76:1 | 3:1 | ✅ |
| `color.border.neutral.strong.default` | `color.background.brand.subtle.default` | `slate.500` sobre `brand.50` | 4,53:1 | 3:1 | ✅ |
| `color.border.neutral.strong.default` | `color.background.info.subtle.default` | `slate.500` sobre `blue.50` | 4,38:1 | 3:1 | ✅ |
| `color.border.neutral.strong.default` | `color.background.success.subtle.default` | `slate.500` sobre `green.50` | 4,55:1 | 3:1 | ✅ |
| `color.border.neutral.strong.default` | `color.background.warning.subtle.default` | `slate.500` sobre `orange.50` | 4,49:1 | 3:1 | ✅ |
| `color.border.neutral.strong.default` | `color.background.error.subtle.default` | `slate.500` sobre `red.50` | 4,35:1 | 3:1 | ✅ |
| `color.border.brand.default.default` | `color.background.neutral.default.default` | `brand.800` sobre `slate.50` | 6,90:1 | 3:1 | ✅ |
| `color.border.brand.default.default` | `color.background.neutral.default.hover` | `brand.800` sobre `slate.100` | 6,59:1 | 3:1 | ✅ |
| `color.border.brand.default.default` | `color.background.neutral.default.pressed` | `brand.800` sobre `slate.200` | 5,86:1 | 3:1 | ✅ |
| `color.border.brand.default.default` | `color.background.neutral.default.disabled` | `brand.800` sobre `slate.100` | 6,59:1 | 3:1 | ✅ |
| `color.border.brand.default.default` | `color.background.neutral.subtle.default` | `brand.800` sobre `slate.100` | 6,59:1 | 3:1 | ✅ |
| `color.border.brand.default.default` | `color.background.neutral.strong.default` | `brand.800` sobre `slate.200` | 5,86:1 | 3:1 | ✅ |
| `color.border.brand.default.default` | `color.background.neutral.raised.default` | `brand.800` sobre `white` | 7,22:1 | 3:1 | ✅ |
| `color.border.brand.default.default` | `color.background.brand.subtle.default` | `brand.800` sobre `brand.50` | 6,86:1 | 3:1 | ✅ |
| `color.border.brand.default.default` | `color.background.info.subtle.default` | `brand.800` sobre `blue.50` | 6,64:1 | 3:1 | ✅ |
| `color.border.brand.default.default` | `color.background.success.subtle.default` | `brand.800` sobre `green.50` | 6,90:1 | 3:1 | ✅ |
| `color.border.brand.default.default` | `color.background.warning.subtle.default` | `brand.800` sobre `orange.50` | 6,80:1 | 3:1 | ✅ |
| `color.border.brand.default.default` | `color.background.error.subtle.default` | `brand.800` sobre `red.50` | 6,60:1 | 3:1 | ✅ |
| `color.border.info.default.default` | `color.background.neutral.default.default` | `blue.700` sobre `slate.50` | 6,53:1 | 3:1 | ✅ |
| `color.border.info.default.default` | `color.background.neutral.default.hover` | `blue.700` sobre `slate.100` | 6,24:1 | 3:1 | ✅ |
| `color.border.info.default.default` | `color.background.neutral.default.pressed` | `blue.700` sobre `slate.200` | 5,54:1 | 3:1 | ✅ |
| `color.border.info.default.default` | `color.background.neutral.default.disabled` | `blue.700` sobre `slate.100` | 6,24:1 | 3:1 | ✅ |
| `color.border.info.default.default` | `color.background.neutral.subtle.default` | `blue.700` sobre `slate.100` | 6,24:1 | 3:1 | ✅ |
| `color.border.info.default.default` | `color.background.neutral.strong.default` | `blue.700` sobre `slate.200` | 5,54:1 | 3:1 | ✅ |
| `color.border.info.default.default` | `color.background.neutral.raised.default` | `blue.700` sobre `white` | 6,83:1 | 3:1 | ✅ |
| `color.border.info.default.default` | `color.background.brand.subtle.default` | `blue.700` sobre `brand.50` | 6,49:1 | 3:1 | ✅ |
| `color.border.info.default.default` | `color.background.info.subtle.default` | `blue.700` sobre `blue.50` | 6,28:1 | 3:1 | ✅ |
| `color.border.info.default.default` | `color.background.success.subtle.default` | `blue.700` sobre `green.50` | 6,53:1 | 3:1 | ✅ |
| `color.border.info.default.default` | `color.background.warning.subtle.default` | `blue.700` sobre `orange.50` | 6,44:1 | 3:1 | ✅ |
| `color.border.info.default.default` | `color.background.error.subtle.default` | `blue.700` sobre `red.50` | 6,25:1 | 3:1 | ✅ |
| `color.border.success.default.default` | `color.background.neutral.default.default` | `green.700` sobre `slate.50` | 4,73:1 | 3:1 | ✅ |
| `color.border.success.default.default` | `color.background.neutral.default.hover` | `green.700` sobre `slate.100` | 4,51:1 | 3:1 | ✅ |
| `color.border.success.default.default` | `color.background.neutral.default.pressed` | `green.700` sobre `slate.200` | 4,01:1 | 3:1 | ✅ |
| `color.border.success.default.default` | `color.background.neutral.default.disabled` | `green.700` sobre `slate.100` | 4,51:1 | 3:1 | ✅ |
| `color.border.success.default.default` | `color.background.neutral.subtle.default` | `green.700` sobre `slate.100` | 4,51:1 | 3:1 | ✅ |
| `color.border.success.default.default` | `color.background.neutral.strong.default` | `green.700` sobre `slate.200` | 4,01:1 | 3:1 | ✅ |
| `color.border.success.default.default` | `color.background.neutral.raised.default` | `green.700` sobre `white` | 4,95:1 | 3:1 | ✅ |
| `color.border.success.default.default` | `color.background.brand.subtle.default` | `green.700` sobre `brand.50` | 4,70:1 | 3:1 | ✅ |
| `color.border.success.default.default` | `color.background.info.subtle.default` | `green.700` sobre `blue.50` | 4,54:1 | 3:1 | ✅ |
| `color.border.success.default.default` | `color.background.success.subtle.default` | `green.700` sobre `green.50` | 4,72:1 | 3:1 | ✅ |
| `color.border.success.default.default` | `color.background.warning.subtle.default` | `green.700` sobre `orange.50` | 4,66:1 | 3:1 | ✅ |
| `color.border.success.default.default` | `color.background.error.subtle.default` | `green.700` sobre `red.50` | 4,52:1 | 3:1 | ✅ |
| `color.border.warning.default.default` | `color.background.neutral.default.default` | `orange.700` sobre `slate.50` | 4,99:1 | 3:1 | ✅ |
| `color.border.warning.default.default` | `color.background.neutral.default.hover` | `orange.700` sobre `slate.100` | 4,77:1 | 3:1 | ✅ |
| `color.border.warning.default.default` | `color.background.neutral.default.pressed` | `orange.700` sobre `slate.200` | 4,24:1 | 3:1 | ✅ |
| `color.border.warning.default.default` | `color.background.neutral.default.disabled` | `orange.700` sobre `slate.100` | 4,77:1 | 3:1 | ✅ |
| `color.border.warning.default.default` | `color.background.neutral.subtle.default` | `orange.700` sobre `slate.100` | 4,77:1 | 3:1 | ✅ |
| `color.border.warning.default.default` | `color.background.neutral.strong.default` | `orange.700` sobre `slate.200` | 4,24:1 | 3:1 | ✅ |
| `color.border.warning.default.default` | `color.background.neutral.raised.default` | `orange.700` sobre `white` | 5,22:1 | 3:1 | ✅ |
| `color.border.warning.default.default` | `color.background.brand.subtle.default` | `orange.700` sobre `brand.50` | 4,96:1 | 3:1 | ✅ |
| `color.border.warning.default.default` | `color.background.info.subtle.default` | `orange.700` sobre `blue.50` | 4,80:1 | 3:1 | ✅ |
| `color.border.warning.default.default` | `color.background.success.subtle.default` | `orange.700` sobre `green.50` | 4,99:1 | 3:1 | ✅ |
| `color.border.warning.default.default` | `color.background.warning.subtle.default` | `orange.700` sobre `orange.50` | 4,92:1 | 3:1 | ✅ |
| `color.border.warning.default.default` | `color.background.error.subtle.default` | `orange.700` sobre `red.50` | 4,77:1 | 3:1 | ✅ |
| `color.border.error.default.default` | `color.background.neutral.default.default` | `red.700` sobre `slate.50` | 6,14:1 | 3:1 | ✅ |
| `color.border.error.default.default` | `color.background.neutral.default.hover` | `red.700` sobre `slate.100` | 5,86:1 | 3:1 | ✅ |
| `color.border.error.default.default` | `color.background.neutral.default.pressed` | `red.700` sobre `slate.200` | 5,21:1 | 3:1 | ✅ |
| `color.border.error.default.default` | `color.background.neutral.default.disabled` | `red.700` sobre `slate.100` | 5,86:1 | 3:1 | ✅ |
| `color.border.error.default.default` | `color.background.neutral.subtle.default` | `red.700` sobre `slate.100` | 5,86:1 | 3:1 | ✅ |
| `color.border.error.default.default` | `color.background.neutral.strong.default` | `red.700` sobre `slate.200` | 5,21:1 | 3:1 | ✅ |
| `color.border.error.default.default` | `color.background.neutral.raised.default` | `red.700` sobre `white` | 6,42:1 | 3:1 | ✅ |
| `color.border.error.default.default` | `color.background.brand.subtle.default` | `red.700` sobre `brand.50` | 6,10:1 | 3:1 | ✅ |
| `color.border.error.default.default` | `color.background.info.subtle.default` | `red.700` sobre `blue.50` | 5,90:1 | 3:1 | ✅ |
| `color.border.error.default.default` | `color.background.success.subtle.default` | `red.700` sobre `green.50` | 6,13:1 | 3:1 | ✅ |
| `color.border.error.default.default` | `color.background.warning.subtle.default` | `red.700` sobre `orange.50` | 6,05:1 | 3:1 | ✅ |
| `color.border.error.default.default` | `color.background.error.subtle.default` | `red.700` sobre `red.50` | 5,87:1 | 3:1 | ✅ |
| `color.border.focus.default.default` | `color.background.neutral.default.default` | `brand.900` sobre `slate.50` | 8,94:1 | 3:1 | ✅ |
| `color.border.focus.default.default` | `color.background.neutral.default.hover` | `brand.900` sobre `slate.100` | 8,54:1 | 3:1 | ✅ |
| `color.border.focus.default.default` | `color.background.neutral.default.pressed` | `brand.900` sobre `slate.200` | 7,59:1 | 3:1 | ✅ |
| `color.border.focus.default.default` | `color.background.neutral.default.disabled` | `brand.900` sobre `slate.100` | 8,54:1 | 3:1 | ✅ |
| `color.border.focus.default.default` | `color.background.neutral.subtle.default` | `brand.900` sobre `slate.100` | 8,54:1 | 3:1 | ✅ |
| `color.border.focus.default.default` | `color.background.neutral.strong.default` | `brand.900` sobre `slate.200` | 7,59:1 | 3:1 | ✅ |
| `color.border.focus.default.default` | `color.background.neutral.raised.default` | `brand.900` sobre `white` | 9,35:1 | 3:1 | ✅ |
| `color.border.focus.default.default` | `color.background.brand.subtle.default` | `brand.900` sobre `brand.50` | 8,88:1 | 3:1 | ✅ |
| `color.border.focus.default.default` | `color.background.info.subtle.default` | `brand.900` sobre `blue.50` | 8,59:1 | 3:1 | ✅ |
| `color.border.focus.default.default` | `color.background.success.subtle.default` | `brand.900` sobre `green.50` | 8,93:1 | 3:1 | ✅ |
| `color.border.focus.default.default` | `color.background.warning.subtle.default` | `brand.900` sobre `orange.50` | 8,81:1 | 3:1 | ✅ |
| `color.border.focus.default.default` | `color.background.error.subtle.default` | `brand.900` sobre `red.50` | 8,55:1 | 3:1 | ✅ |

### Iconos normales sobre fondos claros

| Color | Fondo | Primitivos | Contraste | Mínimo | |
|---|---|---|---|---|---|
| `color.icon.neutral.default.default` | `color.background.neutral.default.default` | `slate.700` sobre `slate.50` | 9,90:1 | 3:1 | ✅ |
| `color.icon.neutral.default.default` | `color.background.neutral.default.hover` | `slate.700` sobre `slate.100` | 9,45:1 | 3:1 | ✅ |
| `color.icon.neutral.default.default` | `color.background.neutral.default.pressed` | `slate.700` sobre `slate.200` | 8,40:1 | 3:1 | ✅ |
| `color.icon.neutral.default.default` | `color.background.neutral.default.disabled` | `slate.700` sobre `slate.100` | 9,45:1 | 3:1 | ✅ |
| `color.icon.neutral.default.default` | `color.background.neutral.subtle.default` | `slate.700` sobre `slate.100` | 9,45:1 | 3:1 | ✅ |
| `color.icon.neutral.default.default` | `color.background.neutral.strong.default` | `slate.700` sobre `slate.200` | 8,40:1 | 3:1 | ✅ |
| `color.icon.neutral.default.default` | `color.background.neutral.raised.default` | `slate.700` sobre `white` | 10,36:1 | 3:1 | ✅ |
| `color.icon.neutral.default.default` | `color.background.brand.subtle.default` | `slate.700` sobre `brand.50` | 9,84:1 | 3:1 | ✅ |
| `color.icon.neutral.default.default` | `color.background.info.subtle.default` | `slate.700` sobre `blue.50` | 9,52:1 | 3:1 | ✅ |
| `color.icon.neutral.default.default` | `color.background.success.subtle.default` | `slate.700` sobre `green.50` | 9,89:1 | 3:1 | ✅ |
| `color.icon.neutral.default.default` | `color.background.warning.subtle.default` | `slate.700` sobre `orange.50` | 9,75:1 | 3:1 | ✅ |
| `color.icon.neutral.default.default` | `color.background.error.subtle.default` | `slate.700` sobre `red.50` | 9,47:1 | 3:1 | ✅ |
| `color.icon.neutral.default.disabled` | `color.background.neutral.default.default` | `slate.500` sobre `slate.50` | 4,55:1 | 3:1 | ✅ |
| `color.icon.neutral.default.disabled` | `color.background.neutral.default.hover` | `slate.500` sobre `slate.100` | 4,35:1 | 3:1 | ✅ |
| `color.icon.neutral.default.disabled` | `color.background.neutral.default.pressed` | `slate.500` sobre `slate.200` | 3,86:1 | 3:1 | ✅ |
| `color.icon.neutral.default.disabled` | `color.background.neutral.default.disabled` | `slate.500` sobre `slate.100` | 4,35:1 | 3:1 | ✅ |
| `color.icon.neutral.default.disabled` | `color.background.neutral.subtle.default` | `slate.500` sobre `slate.100` | 4,35:1 | 3:1 | ✅ |
| `color.icon.neutral.default.disabled` | `color.background.neutral.strong.default` | `slate.500` sobre `slate.200` | 3,86:1 | 3:1 | ✅ |
| `color.icon.neutral.default.disabled` | `color.background.neutral.raised.default` | `slate.500` sobre `white` | 4,76:1 | 3:1 | ✅ |
| `color.icon.neutral.default.disabled` | `color.background.brand.subtle.default` | `slate.500` sobre `brand.50` | 4,53:1 | 3:1 | ✅ |
| `color.icon.neutral.default.disabled` | `color.background.info.subtle.default` | `slate.500` sobre `blue.50` | 4,38:1 | 3:1 | ✅ |
| `color.icon.neutral.default.disabled` | `color.background.success.subtle.default` | `slate.500` sobre `green.50` | 4,55:1 | 3:1 | ✅ |
| `color.icon.neutral.default.disabled` | `color.background.warning.subtle.default` | `slate.500` sobre `orange.50` | 4,49:1 | 3:1 | ✅ |
| `color.icon.neutral.default.disabled` | `color.background.error.subtle.default` | `slate.500` sobre `red.50` | 4,35:1 | 3:1 | ✅ |
| `color.icon.neutral.subtle.default` | `color.background.neutral.default.default` | `slate.500` sobre `slate.50` | 4,55:1 | 3:1 | ✅ |
| `color.icon.neutral.subtle.default` | `color.background.neutral.default.hover` | `slate.500` sobre `slate.100` | 4,35:1 | 3:1 | ✅ |
| `color.icon.neutral.subtle.default` | `color.background.neutral.default.pressed` | `slate.500` sobre `slate.200` | 3,86:1 | 3:1 | ✅ |
| `color.icon.neutral.subtle.default` | `color.background.neutral.default.disabled` | `slate.500` sobre `slate.100` | 4,35:1 | 3:1 | ✅ |
| `color.icon.neutral.subtle.default` | `color.background.neutral.subtle.default` | `slate.500` sobre `slate.100` | 4,35:1 | 3:1 | ✅ |
| `color.icon.neutral.subtle.default` | `color.background.neutral.strong.default` | `slate.500` sobre `slate.200` | 3,86:1 | 3:1 | ✅ |
| `color.icon.neutral.subtle.default` | `color.background.neutral.raised.default` | `slate.500` sobre `white` | 4,76:1 | 3:1 | ✅ |
| `color.icon.neutral.subtle.default` | `color.background.brand.subtle.default` | `slate.500` sobre `brand.50` | 4,53:1 | 3:1 | ✅ |
| `color.icon.neutral.subtle.default` | `color.background.info.subtle.default` | `slate.500` sobre `blue.50` | 4,38:1 | 3:1 | ✅ |
| `color.icon.neutral.subtle.default` | `color.background.success.subtle.default` | `slate.500` sobre `green.50` | 4,55:1 | 3:1 | ✅ |
| `color.icon.neutral.subtle.default` | `color.background.warning.subtle.default` | `slate.500` sobre `orange.50` | 4,49:1 | 3:1 | ✅ |
| `color.icon.neutral.subtle.default` | `color.background.error.subtle.default` | `slate.500` sobre `red.50` | 4,35:1 | 3:1 | ✅ |
| `color.icon.brand.default.default` | `color.background.neutral.default.default` | `brand.800` sobre `slate.50` | 6,90:1 | 3:1 | ✅ |
| `color.icon.brand.default.default` | `color.background.neutral.default.hover` | `brand.800` sobre `slate.100` | 6,59:1 | 3:1 | ✅ |
| `color.icon.brand.default.default` | `color.background.neutral.default.pressed` | `brand.800` sobre `slate.200` | 5,86:1 | 3:1 | ✅ |
| `color.icon.brand.default.default` | `color.background.neutral.default.disabled` | `brand.800` sobre `slate.100` | 6,59:1 | 3:1 | ✅ |
| `color.icon.brand.default.default` | `color.background.neutral.subtle.default` | `brand.800` sobre `slate.100` | 6,59:1 | 3:1 | ✅ |
| `color.icon.brand.default.default` | `color.background.neutral.strong.default` | `brand.800` sobre `slate.200` | 5,86:1 | 3:1 | ✅ |
| `color.icon.brand.default.default` | `color.background.neutral.raised.default` | `brand.800` sobre `white` | 7,22:1 | 3:1 | ✅ |
| `color.icon.brand.default.default` | `color.background.brand.subtle.default` | `brand.800` sobre `brand.50` | 6,86:1 | 3:1 | ✅ |
| `color.icon.brand.default.default` | `color.background.info.subtle.default` | `brand.800` sobre `blue.50` | 6,64:1 | 3:1 | ✅ |
| `color.icon.brand.default.default` | `color.background.success.subtle.default` | `brand.800` sobre `green.50` | 6,90:1 | 3:1 | ✅ |
| `color.icon.brand.default.default` | `color.background.warning.subtle.default` | `brand.800` sobre `orange.50` | 6,80:1 | 3:1 | ✅ |
| `color.icon.brand.default.default` | `color.background.error.subtle.default` | `brand.800` sobre `red.50` | 6,60:1 | 3:1 | ✅ |
| `color.icon.info.default.default` | `color.background.neutral.default.default` | `blue.700` sobre `slate.50` | 6,53:1 | 3:1 | ✅ |
| `color.icon.info.default.default` | `color.background.neutral.default.hover` | `blue.700` sobre `slate.100` | 6,24:1 | 3:1 | ✅ |
| `color.icon.info.default.default` | `color.background.neutral.default.pressed` | `blue.700` sobre `slate.200` | 5,54:1 | 3:1 | ✅ |
| `color.icon.info.default.default` | `color.background.neutral.default.disabled` | `blue.700` sobre `slate.100` | 6,24:1 | 3:1 | ✅ |
| `color.icon.info.default.default` | `color.background.neutral.subtle.default` | `blue.700` sobre `slate.100` | 6,24:1 | 3:1 | ✅ |
| `color.icon.info.default.default` | `color.background.neutral.strong.default` | `blue.700` sobre `slate.200` | 5,54:1 | 3:1 | ✅ |
| `color.icon.info.default.default` | `color.background.neutral.raised.default` | `blue.700` sobre `white` | 6,83:1 | 3:1 | ✅ |
| `color.icon.info.default.default` | `color.background.brand.subtle.default` | `blue.700` sobre `brand.50` | 6,49:1 | 3:1 | ✅ |
| `color.icon.info.default.default` | `color.background.info.subtle.default` | `blue.700` sobre `blue.50` | 6,28:1 | 3:1 | ✅ |
| `color.icon.info.default.default` | `color.background.success.subtle.default` | `blue.700` sobre `green.50` | 6,53:1 | 3:1 | ✅ |
| `color.icon.info.default.default` | `color.background.warning.subtle.default` | `blue.700` sobre `orange.50` | 6,44:1 | 3:1 | ✅ |
| `color.icon.info.default.default` | `color.background.error.subtle.default` | `blue.700` sobre `red.50` | 6,25:1 | 3:1 | ✅ |
| `color.icon.success.default.default` | `color.background.neutral.default.default` | `green.700` sobre `slate.50` | 4,73:1 | 3:1 | ✅ |
| `color.icon.success.default.default` | `color.background.neutral.default.hover` | `green.700` sobre `slate.100` | 4,51:1 | 3:1 | ✅ |
| `color.icon.success.default.default` | `color.background.neutral.default.pressed` | `green.700` sobre `slate.200` | 4,01:1 | 3:1 | ✅ |
| `color.icon.success.default.default` | `color.background.neutral.default.disabled` | `green.700` sobre `slate.100` | 4,51:1 | 3:1 | ✅ |
| `color.icon.success.default.default` | `color.background.neutral.subtle.default` | `green.700` sobre `slate.100` | 4,51:1 | 3:1 | ✅ |
| `color.icon.success.default.default` | `color.background.neutral.strong.default` | `green.700` sobre `slate.200` | 4,01:1 | 3:1 | ✅ |
| `color.icon.success.default.default` | `color.background.neutral.raised.default` | `green.700` sobre `white` | 4,95:1 | 3:1 | ✅ |
| `color.icon.success.default.default` | `color.background.brand.subtle.default` | `green.700` sobre `brand.50` | 4,70:1 | 3:1 | ✅ |
| `color.icon.success.default.default` | `color.background.info.subtle.default` | `green.700` sobre `blue.50` | 4,54:1 | 3:1 | ✅ |
| `color.icon.success.default.default` | `color.background.success.subtle.default` | `green.700` sobre `green.50` | 4,72:1 | 3:1 | ✅ |
| `color.icon.success.default.default` | `color.background.warning.subtle.default` | `green.700` sobre `orange.50` | 4,66:1 | 3:1 | ✅ |
| `color.icon.success.default.default` | `color.background.error.subtle.default` | `green.700` sobre `red.50` | 4,52:1 | 3:1 | ✅ |
| `color.icon.warning.default.default` | `color.background.neutral.default.default` | `orange.700` sobre `slate.50` | 4,99:1 | 3:1 | ✅ |
| `color.icon.warning.default.default` | `color.background.neutral.default.hover` | `orange.700` sobre `slate.100` | 4,77:1 | 3:1 | ✅ |
| `color.icon.warning.default.default` | `color.background.neutral.default.pressed` | `orange.700` sobre `slate.200` | 4,24:1 | 3:1 | ✅ |
| `color.icon.warning.default.default` | `color.background.neutral.default.disabled` | `orange.700` sobre `slate.100` | 4,77:1 | 3:1 | ✅ |
| `color.icon.warning.default.default` | `color.background.neutral.subtle.default` | `orange.700` sobre `slate.100` | 4,77:1 | 3:1 | ✅ |
| `color.icon.warning.default.default` | `color.background.neutral.strong.default` | `orange.700` sobre `slate.200` | 4,24:1 | 3:1 | ✅ |
| `color.icon.warning.default.default` | `color.background.neutral.raised.default` | `orange.700` sobre `white` | 5,22:1 | 3:1 | ✅ |
| `color.icon.warning.default.default` | `color.background.brand.subtle.default` | `orange.700` sobre `brand.50` | 4,96:1 | 3:1 | ✅ |
| `color.icon.warning.default.default` | `color.background.info.subtle.default` | `orange.700` sobre `blue.50` | 4,80:1 | 3:1 | ✅ |
| `color.icon.warning.default.default` | `color.background.success.subtle.default` | `orange.700` sobre `green.50` | 4,99:1 | 3:1 | ✅ |
| `color.icon.warning.default.default` | `color.background.warning.subtle.default` | `orange.700` sobre `orange.50` | 4,92:1 | 3:1 | ✅ |
| `color.icon.warning.default.default` | `color.background.error.subtle.default` | `orange.700` sobre `red.50` | 4,77:1 | 3:1 | ✅ |
| `color.icon.error.default.default` | `color.background.neutral.default.default` | `red.700` sobre `slate.50` | 6,14:1 | 3:1 | ✅ |
| `color.icon.error.default.default` | `color.background.neutral.default.hover` | `red.700` sobre `slate.100` | 5,86:1 | 3:1 | ✅ |
| `color.icon.error.default.default` | `color.background.neutral.default.pressed` | `red.700` sobre `slate.200` | 5,21:1 | 3:1 | ✅ |
| `color.icon.error.default.default` | `color.background.neutral.default.disabled` | `red.700` sobre `slate.100` | 5,86:1 | 3:1 | ✅ |
| `color.icon.error.default.default` | `color.background.neutral.subtle.default` | `red.700` sobre `slate.100` | 5,86:1 | 3:1 | ✅ |
| `color.icon.error.default.default` | `color.background.neutral.strong.default` | `red.700` sobre `slate.200` | 5,21:1 | 3:1 | ✅ |
| `color.icon.error.default.default` | `color.background.neutral.raised.default` | `red.700` sobre `white` | 6,42:1 | 3:1 | ✅ |
| `color.icon.error.default.default` | `color.background.brand.subtle.default` | `red.700` sobre `brand.50` | 6,10:1 | 3:1 | ✅ |
| `color.icon.error.default.default` | `color.background.info.subtle.default` | `red.700` sobre `blue.50` | 5,90:1 | 3:1 | ✅ |
| `color.icon.error.default.default` | `color.background.success.subtle.default` | `red.700` sobre `green.50` | 6,13:1 | 3:1 | ✅ |
| `color.icon.error.default.default` | `color.background.warning.subtle.default` | `red.700` sobre `orange.50` | 6,05:1 | 3:1 | ✅ |
| `color.icon.error.default.default` | `color.background.error.subtle.default` | `red.700` sobre `red.50` | 5,87:1 | 3:1 | ✅ |

### Iconos inverted sobre fondos fuertes

| Color | Fondo | Primitivos | Contraste | Mínimo | |
|---|---|---|---|---|---|
| `color.icon.neutral.inverted.default` | `color.background.neutral.inverted.default` | `slate.50` sobre `slate.900` | 17,04:1 | 3:1 | ✅ |
| `color.icon.neutral.inverted.default` | `color.background.brand.default.default` | `slate.50` sobre `brand.800` | 6,90:1 | 3:1 | ✅ |
| `color.icon.neutral.inverted.default` | `color.background.brand.default.hover` | `slate.50` sobre `brand.900` | 8,94:1 | 3:1 | ✅ |
| `color.icon.neutral.inverted.default` | `color.background.brand.default.pressed` | `slate.50` sobre `brand.950` | 12,87:1 | 3:1 | ✅ |
| `color.icon.neutral.inverted.default` | `color.background.info.default.default` | `slate.50` sobre `blue.700` | 6,53:1 | 3:1 | ✅ |
| `color.icon.neutral.inverted.default` | `color.background.success.default.default` | `slate.50` sobre `green.700` | 4,73:1 | 3:1 | ✅ |
| `color.icon.neutral.inverted.default` | `color.background.warning.default.default` | `slate.50` sobre `orange.700` | 4,99:1 | 3:1 | ✅ |
| `color.icon.neutral.inverted.default` | `color.background.error.default.default` | `slate.50` sobre `red.700` | 6,14:1 | 3:1 | ✅ |
| `color.icon.neutral.inverted.default` | `color.background.error.default.hover` | `slate.50` sobre `red.800` | 7,99:1 | 3:1 | ✅ |
| `color.icon.neutral.inverted.default` | `color.background.error.default.pressed` | `slate.50` sobre `red.900` | 9,58:1 | 3:1 | ✅ |
| `color.icon.brand.inverted.default` | `color.background.neutral.inverted.default` | `brand.50` sobre `slate.900` | 16,94:1 | 3:1 | ✅ |
| `color.icon.brand.inverted.default` | `color.background.brand.default.default` | `brand.50` sobre `brand.800` | 6,86:1 | 3:1 | ✅ |
| `color.icon.brand.inverted.default` | `color.background.brand.default.hover` | `brand.50` sobre `brand.900` | 8,88:1 | 3:1 | ✅ |
| `color.icon.brand.inverted.default` | `color.background.brand.default.pressed` | `brand.50` sobre `brand.950` | 12,79:1 | 3:1 | ✅ |
| `color.icon.brand.inverted.default` | `color.background.info.default.default` | `brand.50` sobre `blue.700` | 6,49:1 | 3:1 | ✅ |
| `color.icon.brand.inverted.default` | `color.background.success.default.default` | `brand.50` sobre `green.700` | 4,70:1 | 3:1 | ✅ |
| `color.icon.brand.inverted.default` | `color.background.warning.default.default` | `brand.50` sobre `orange.700` | 4,96:1 | 3:1 | ✅ |
| `color.icon.brand.inverted.default` | `color.background.error.default.default` | `brand.50` sobre `red.700` | 6,10:1 | 3:1 | ✅ |
| `color.icon.brand.inverted.default` | `color.background.error.default.hover` | `brand.50` sobre `red.800` | 7,94:1 | 3:1 | ✅ |
| `color.icon.brand.inverted.default` | `color.background.error.default.pressed` | `brand.50` sobre `red.900` | 9,52:1 | 3:1 | ✅ |
| `color.icon.info.inverted.default` | `color.background.neutral.inverted.default` | `blue.50` sobre `slate.900` | 16,38:1 | 3:1 | ✅ |
| `color.icon.info.inverted.default` | `color.background.brand.default.default` | `blue.50` sobre `brand.800` | 6,64:1 | 3:1 | ✅ |
| `color.icon.info.inverted.default` | `color.background.brand.default.hover` | `blue.50` sobre `brand.900` | 8,59:1 | 3:1 | ✅ |
| `color.icon.info.inverted.default` | `color.background.brand.default.pressed` | `blue.50` sobre `brand.950` | 12,38:1 | 3:1 | ✅ |
| `color.icon.info.inverted.default` | `color.background.info.default.default` | `blue.50` sobre `blue.700` | 6,28:1 | 3:1 | ✅ |
| `color.icon.info.inverted.default` | `color.background.success.default.default` | `blue.50` sobre `green.700` | 4,54:1 | 3:1 | ✅ |
| `color.icon.info.inverted.default` | `color.background.warning.default.default` | `blue.50` sobre `orange.700` | 4,80:1 | 3:1 | ✅ |
| `color.icon.info.inverted.default` | `color.background.error.default.default` | `blue.50` sobre `red.700` | 5,90:1 | 3:1 | ✅ |
| `color.icon.info.inverted.default` | `color.background.error.default.hover` | `blue.50` sobre `red.800` | 7,68:1 | 3:1 | ✅ |
| `color.icon.info.inverted.default` | `color.background.error.default.pressed` | `blue.50` sobre `red.900` | 9,21:1 | 3:1 | ✅ |
| `color.icon.success.inverted.default` | `color.background.neutral.inverted.default` | `green.50` sobre `slate.900` | 17,03:1 | 3:1 | ✅ |
| `color.icon.success.inverted.default` | `color.background.brand.default.default` | `green.50` sobre `brand.800` | 6,90:1 | 3:1 | ✅ |
| `color.icon.success.inverted.default` | `color.background.brand.default.hover` | `green.50` sobre `brand.900` | 8,93:1 | 3:1 | ✅ |
| `color.icon.success.inverted.default` | `color.background.brand.default.pressed` | `green.50` sobre `brand.950` | 12,87:1 | 3:1 | ✅ |
| `color.icon.success.inverted.default` | `color.background.info.default.default` | `green.50` sobre `blue.700` | 6,53:1 | 3:1 | ✅ |
| `color.icon.success.inverted.default` | `color.background.success.default.default` | `green.50` sobre `green.700` | 4,72:1 | 3:1 | ✅ |
| `color.icon.success.inverted.default` | `color.background.warning.default.default` | `green.50` sobre `orange.700` | 4,99:1 | 3:1 | ✅ |
| `color.icon.success.inverted.default` | `color.background.error.default.default` | `green.50` sobre `red.700` | 6,13:1 | 3:1 | ✅ |
| `color.icon.success.inverted.default` | `color.background.error.default.hover` | `green.50` sobre `red.800` | 7,98:1 | 3:1 | ✅ |
| `color.icon.success.inverted.default` | `color.background.error.default.pressed` | `green.50` sobre `red.900` | 9,58:1 | 3:1 | ✅ |
| `color.icon.warning.inverted.default` | `color.background.neutral.inverted.default` | `orange.50` sobre `slate.900` | 16,79:1 | 3:1 | ✅ |
| `color.icon.warning.inverted.default` | `color.background.brand.default.default` | `orange.50` sobre `brand.800` | 6,80:1 | 3:1 | ✅ |
| `color.icon.warning.inverted.default` | `color.background.brand.default.hover` | `orange.50` sobre `brand.900` | 8,81:1 | 3:1 | ✅ |
| `color.icon.warning.inverted.default` | `color.background.brand.default.pressed` | `orange.50` sobre `brand.950` | 12,69:1 | 3:1 | ✅ |
| `color.icon.warning.inverted.default` | `color.background.info.default.default` | `orange.50` sobre `blue.700` | 6,44:1 | 3:1 | ✅ |
| `color.icon.warning.inverted.default` | `color.background.success.default.default` | `orange.50` sobre `green.700` | 4,66:1 | 3:1 | ✅ |
| `color.icon.warning.inverted.default` | `color.background.warning.default.default` | `orange.50` sobre `orange.700` | 4,92:1 | 3:1 | ✅ |
| `color.icon.warning.inverted.default` | `color.background.error.default.default` | `orange.50` sobre `red.700` | 6,05:1 | 3:1 | ✅ |
| `color.icon.warning.inverted.default` | `color.background.error.default.hover` | `orange.50` sobre `red.800` | 7,87:1 | 3:1 | ✅ |
| `color.icon.warning.inverted.default` | `color.background.error.default.pressed` | `orange.50` sobre `red.900` | 9,44:1 | 3:1 | ✅ |
| `color.icon.error.inverted.default` | `color.background.neutral.inverted.default` | `red.50` sobre `slate.900` | 16,30:1 | 3:1 | ✅ |
| `color.icon.error.inverted.default` | `color.background.brand.default.default` | `red.50` sobre `brand.800` | 6,60:1 | 3:1 | ✅ |
| `color.icon.error.inverted.default` | `color.background.brand.default.hover` | `red.50` sobre `brand.900` | 8,55:1 | 3:1 | ✅ |
| `color.icon.error.inverted.default` | `color.background.brand.default.pressed` | `red.50` sobre `brand.950` | 12,31:1 | 3:1 | ✅ |
| `color.icon.error.inverted.default` | `color.background.info.default.default` | `red.50` sobre `blue.700` | 6,25:1 | 3:1 | ✅ |
| `color.icon.error.inverted.default` | `color.background.success.default.default` | `red.50` sobre `green.700` | 4,52:1 | 3:1 | ✅ |
| `color.icon.error.inverted.default` | `color.background.warning.default.default` | `red.50` sobre `orange.700` | 4,77:1 | 3:1 | ✅ |
| `color.icon.error.inverted.default` | `color.background.error.default.default` | `red.50` sobre `red.700` | 5,87:1 | 3:1 | ✅ |
| `color.icon.error.inverted.default` | `color.background.error.default.hover` | `red.50` sobre `red.800` | 7,64:1 | 3:1 | ✅ |
| `color.icon.error.inverted.default` | `color.background.error.default.pressed` | `red.50` sobre `red.900` | 9,16:1 | 3:1 | ✅ |
