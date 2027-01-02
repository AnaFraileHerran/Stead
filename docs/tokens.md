<!-- Generado por scripts/build-tokens.mjs a partir de tokens/tokens.json. No lo edites a mano: cambia tokens.json y ejecuta npm run tokens. -->

# Clases de los tokens

Qué clase de Tailwind se escribe para usar cada token y a qué token apunta.

- **La clase se forma con la utilidad de Tailwind y el nombre del token:** `bg-` pinta el fondo, `text-` el texto o el icono, `border-` el borde, `outline-` el foco, `rounded-` las esquinas, `h-` la altura, `w-` el ancho, `max-w-` el ancho máximo, `min-h-` la altura mínima, `size-` el tamaño de un icono y `shadow-` la sombra.
- **En los colores no se escribe `default`.**
- **Los estilos de texto reúnen tres tokens en una clase:** `text-heading` pone el tamaño, el interlineado y el peso.
- **Para un solo lado se cambia solo la utilidad:** `pl-` (izquierda) o `pr-` (derecha) en vez de `px-`, con el mismo nombre detrás.
- **Los primitivos no tienen clase,** porque los componentes y las pantallas no los usan directamente.

## Semánticos

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `semantic.color.background.neutral.default.default` | `bg-background-neutral` | `primitive.color.slate.50` |
| `semantic.color.background.neutral.default.hover` | `bg-background-neutral-hover` | `primitive.color.slate.100` |
| `semantic.color.background.neutral.default.pressed` | `bg-background-neutral-pressed` | `primitive.color.slate.200` |
| `semantic.color.background.neutral.default.disabled` | `bg-background-neutral-disabled` | `primitive.color.slate.100` |
| `semantic.color.background.neutral.subtle.default` | `bg-background-neutral-subtle` | `primitive.color.slate.100` |
| `semantic.color.background.neutral.strong.default` | `bg-background-neutral-strong` | `primitive.color.slate.200` |
| `semantic.color.background.neutral.raised.default` | `bg-background-neutral-raised` | `primitive.color.white` |
| `semantic.color.background.neutral.inverted.default` | `bg-background-neutral-inverted` | `primitive.color.slate.900` |
| `semantic.color.background.neutral.overlay.default` | `bg-background-neutral-overlay` | `primitive.shadow.color.25` |
| `semantic.color.background.brand.default.default` | `bg-background-brand` | `primitive.color.brand.800` |
| `semantic.color.background.brand.default.hover` | `bg-background-brand-hover` | `primitive.color.brand.900` |
| `semantic.color.background.brand.default.pressed` | `bg-background-brand-pressed` | `primitive.color.brand.950` |
| `semantic.color.background.brand.subtle.default` | `bg-background-brand-subtle` | `primitive.color.brand.50` |
| `semantic.color.background.info.default.default` | `bg-background-info` | `primitive.color.blue.700` |
| `semantic.color.background.info.subtle.default` | `bg-background-info-subtle` | `primitive.color.blue.50` |
| `semantic.color.background.success.default.default` | `bg-background-success` | `primitive.color.green.700` |
| `semantic.color.background.success.subtle.default` | `bg-background-success-subtle` | `primitive.color.green.50` |
| `semantic.color.background.warning.default.default` | `bg-background-warning` | `primitive.color.orange.700` |
| `semantic.color.background.warning.subtle.default` | `bg-background-warning-subtle` | `primitive.color.orange.50` |
| `semantic.color.background.error.default.default` | `bg-background-error` | `primitive.color.red.700` |
| `semantic.color.background.error.default.hover` | `bg-background-error-hover` | `primitive.color.red.800` |
| `semantic.color.background.error.default.pressed` | `bg-background-error-pressed` | `primitive.color.red.900` |
| `semantic.color.background.error.subtle.default` | `bg-background-error-subtle` | `primitive.color.red.50` |
| `semantic.color.text.neutral.default.default` | `text-text-neutral` | `primitive.color.slate.900` |
| `semantic.color.text.neutral.default.disabled` | `text-text-neutral-disabled` | `primitive.color.slate.600` |
| `semantic.color.text.neutral.subtle.default` | `text-text-neutral-subtle` | `primitive.color.slate.600` |
| `semantic.color.text.neutral.inverted.default` | `text-text-neutral-inverted` | `primitive.color.slate.50` |
| `semantic.color.text.brand.default.default` | `text-text-brand` | `primitive.color.brand.800` |
| `semantic.color.text.brand.inverted.default` | `text-text-brand-inverted` | `primitive.color.brand.50` |
| `semantic.color.text.info.default.default` | `text-text-info` | `primitive.color.blue.800` |
| `semantic.color.text.info.inverted.default` | `text-text-info-inverted` | `primitive.color.blue.50` |
| `semantic.color.text.success.default.default` | `text-text-success` | `primitive.color.green.800` |
| `semantic.color.text.success.inverted.default` | `text-text-success-inverted` | `primitive.color.green.50` |
| `semantic.color.text.warning.default.default` | `text-text-warning` | `primitive.color.orange.800` |
| `semantic.color.text.warning.inverted.default` | `text-text-warning-inverted` | `primitive.color.orange.50` |
| `semantic.color.text.error.default.default` | `text-text-error` | `primitive.color.red.800` |
| `semantic.color.text.error.inverted.default` | `text-text-error-inverted` | `primitive.color.red.50` |
| `semantic.color.icon.neutral.default.default` | `text-icon-neutral` | `primitive.color.slate.700` |
| `semantic.color.icon.neutral.default.disabled` | `text-icon-neutral-disabled` | `primitive.color.slate.500` |
| `semantic.color.icon.neutral.subtle.default` | `text-icon-neutral-subtle` | `primitive.color.slate.500` |
| `semantic.color.icon.neutral.inverted.default` | `text-icon-neutral-inverted` | `primitive.color.slate.50` |
| `semantic.color.icon.brand.default.default` | `text-icon-brand` | `primitive.color.brand.800` |
| `semantic.color.icon.brand.inverted.default` | `text-icon-brand-inverted` | `primitive.color.brand.50` |
| `semantic.color.icon.info.default.default` | `text-icon-info` | `primitive.color.blue.700` |
| `semantic.color.icon.info.inverted.default` | `text-icon-info-inverted` | `primitive.color.blue.50` |
| `semantic.color.icon.success.default.default` | `text-icon-success` | `primitive.color.green.700` |
| `semantic.color.icon.success.inverted.default` | `text-icon-success-inverted` | `primitive.color.green.50` |
| `semantic.color.icon.warning.default.default` | `text-icon-warning` | `primitive.color.orange.700` |
| `semantic.color.icon.warning.inverted.default` | `text-icon-warning-inverted` | `primitive.color.orange.50` |
| `semantic.color.icon.error.default.default` | `text-icon-error` | `primitive.color.red.700` |
| `semantic.color.icon.error.inverted.default` | `text-icon-error-inverted` | `primitive.color.red.50` |
| `semantic.color.border.neutral.default.default` | `border-border-neutral` | `primitive.color.slate.200` |
| `semantic.color.border.neutral.strong.default` | `border-border-neutral-strong` | `primitive.color.slate.500` |
| `semantic.color.border.brand.default.default` | `border-border-brand` | `primitive.color.brand.800` |
| `semantic.color.border.info.default.default` | `border-border-info` | `primitive.color.blue.700` |
| `semantic.color.border.info.subtle.default` | `border-border-info-subtle` | `primitive.color.blue.200` |
| `semantic.color.border.success.default.default` | `border-border-success` | `primitive.color.green.700` |
| `semantic.color.border.success.subtle.default` | `border-border-success-subtle` | `primitive.color.green.200` |
| `semantic.color.border.warning.default.default` | `border-border-warning` | `primitive.color.orange.700` |
| `semantic.color.border.warning.subtle.default` | `border-border-warning-subtle` | `primitive.color.orange.200` |
| `semantic.color.border.error.default.default` | `border-border-error` | `primitive.color.red.700` |
| `semantic.color.border.error.subtle.default` | `border-border-error-subtle` | `primitive.color.red.200` |
| `semantic.color.border.focus.default.default` | `outline-border-focus` | `primitive.color.brand.900` |
| `semantic.typography.display.font-size` | `text-display` | `primitive.font-size.4xl` |
| `semantic.typography.display.line-height` | `text-display` | `primitive.line-height.1000` |
| `semantic.typography.display.font-weight` | `text-display` | `primitive.font-weight.500` |
| `semantic.typography.heading.font-size` | `text-heading` | `primitive.font-size.2xl` |
| `semantic.typography.heading.line-height` | `text-heading` | `primitive.line-height.800` |
| `semantic.typography.heading.font-weight` | `text-heading` | `primitive.font-weight.500` |
| `semantic.typography.title.font-size` | `text-title` | `primitive.font-size.lg` |
| `semantic.typography.title.line-height` | `text-title` | `primitive.line-height.700` |
| `semantic.typography.title.font-weight` | `text-title` | `primitive.font-weight.600` |
| `semantic.typography.body.font-size` | `text-body` | `primitive.font-size.base` |
| `semantic.typography.body.line-height` | `text-body` | `primitive.line-height.600` |
| `semantic.typography.body.font-weight` | `text-body` | `primitive.font-weight.400` |
| `semantic.typography.label.font-size` | `text-label` | `primitive.font-size.sm` |
| `semantic.typography.label.line-height` | `text-label` | `primitive.line-height.500` |
| `semantic.typography.label.font-weight` | `text-label` | `primitive.font-weight.500` |
| `semantic.typography.caption.font-size` | `text-caption` | `primitive.font-size.xs` |
| `semantic.typography.caption.line-height` | `text-caption` | `primitive.line-height.400` |
| `semantic.typography.caption.font-weight` | `text-caption` | `primitive.font-weight.400` |
| `semantic.font-family.default` | `font-family-default` | `primitive.font-family.sans` |
| `semantic.space.none` | `p-space-none`, `gap-space-none` | `primitive.spacing.0` |
| `semantic.space.2xs` | `p-space-2xs`, `gap-space-2xs` | `primitive.spacing.050` |
| `semantic.space.xs` | `p-space-xs`, `gap-space-xs` | `primitive.spacing.100` |
| `semantic.space.sm` | `p-space-sm`, `gap-space-sm` | `primitive.spacing.200` |
| `semantic.space.md` | `p-space-md`, `gap-space-md` | `primitive.spacing.300` |
| `semantic.space.lg` | `p-space-lg`, `gap-space-lg` | `primitive.spacing.400` |
| `semantic.space.xl` | `p-space-xl`, `gap-space-xl` | `primitive.spacing.600` |
| `semantic.space.2xl` | `p-space-2xl`, `gap-space-2xl` | `primitive.spacing.800` |
| `semantic.space.3xl` | `p-space-3xl`, `gap-space-3xl` | `primitive.spacing.1200` |
| `semantic.space.4xl` | `p-space-4xl`, `gap-space-4xl` | `primitive.spacing.1600` |
| `semantic.size.control.sm` | `h-size-control-sm` | `primitive.spacing.800` |
| `semantic.size.control.md` | `h-size-control-md` | `primitive.spacing.1000` |
| `semantic.size.control.lg` | `h-size-control-lg` | `primitive.spacing.1200` |
| `semantic.size.icon.sm` | `size-icon-sm` | `primitive.spacing.400` |
| `semantic.size.icon.md` | `size-icon-md` | `primitive.spacing.500` |
| `semantic.size.icon.lg` | `size-icon-lg` | `primitive.spacing.600` |
| `semantic.size.icon-box.md` | `size-icon-box-md` | `primitive.spacing.1000` |
| `semantic.size.container.sm` | `max-w-size-container-sm` | `primitive.spacing.11200` |
| `semantic.radius.none` | `rounded-radius-none` | `primitive.radius.0` |
| `semantic.radius.sm` | `rounded-radius-sm` | `primitive.radius.100` |
| `semantic.radius.md` | `rounded-radius-md` | `primitive.radius.200` |
| `semantic.radius.lg` | `rounded-radius-lg` | `primitive.radius.300` |
| `semantic.radius.xl` | `rounded-radius-xl` | `primitive.radius.400` |
| `semantic.radius.full` | `rounded-radius-full` | `primitive.radius.full` |
| `semantic.border-width.default` | `border-width-default` | `primitive.border-width.1` |
| `semantic.border-width.strong` | `border-width-strong` | `primitive.border-width.2` |
| `semantic.border-width.focus` | `outline-width-focus` | `primitive.border-width.2` |
| `semantic.elevation.sm` | `shadow-elevation-sm` | offsetX: `primitive.shadow.offset.0`<br>offsetY: `primitive.shadow.offset.100`<br>blur: `primitive.shadow.blur.200`<br>spread: `primitive.shadow.offset.0`<br>color: `primitive.shadow.color.5` |
| `semantic.elevation.md` | `shadow-elevation-md` | offsetX: `primitive.shadow.offset.0`<br>offsetY: `primitive.shadow.offset.400`<br>blur: `primitive.shadow.blur.800`<br>spread: `primitive.shadow.offset.0`<br>color: `primitive.shadow.color.10` |
| `semantic.elevation.lg` | `shadow-elevation-lg` | offsetX: `primitive.shadow.offset.0`<br>offsetY: `primitive.shadow.offset.800`<br>blur: `primitive.shadow.blur.1600`<br>spread: `primitive.shadow.offset.0`<br>color: `primitive.shadow.color.10` |
| `semantic.elevation.focus` | `shadow-elevation-focus` | offsetX: `primitive.shadow.offset.0`<br>offsetY: `primitive.shadow.offset.0`<br>blur: `primitive.shadow.offset.0`<br>spread: `primitive.shadow.offset.600`<br>color: `primitive.color.white` |

## De componente

### Button

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `component.button.background.brand.default.default` | `bg-button-background-brand` | `semantic.color.background.brand.default.default` |
| `component.button.background.brand.default.hover` | `bg-button-background-brand-hover` | `semantic.color.background.brand.default.hover` |
| `component.button.background.brand.default.pressed` | `bg-button-background-brand-pressed` | `semantic.color.background.brand.default.pressed` |
| `component.button.background.neutral.default.default` | `bg-button-background-neutral` | `semantic.color.background.neutral.default.default` |
| `component.button.background.neutral.default.hover` | `bg-button-background-neutral-hover` | `semantic.color.background.neutral.default.hover` |
| `component.button.background.neutral.default.pressed` | `bg-button-background-neutral-pressed` | `semantic.color.background.neutral.default.pressed` |
| `component.button.background.neutral.default.disabled` | `bg-button-background-neutral-disabled` | `semantic.color.background.neutral.default.disabled` |
| `component.button.background.error.default.default` | `bg-button-background-error` | `semantic.color.background.error.default.default` |
| `component.button.background.error.default.hover` | `bg-button-background-error-hover` | `semantic.color.background.error.default.hover` |
| `component.button.background.error.default.pressed` | `bg-button-background-error-pressed` | `semantic.color.background.error.default.pressed` |
| `component.button.text.brand.default.default` | `text-button-text-brand` | `semantic.color.text.brand.default.default` |
| `component.button.text.brand.inverted.default` | `text-button-text-brand-inverted` | `semantic.color.text.brand.inverted.default` |
| `component.button.text.neutral.default.default` | `text-button-text-neutral` | `semantic.color.text.neutral.default.default` |
| `component.button.text.neutral.default.disabled` | `text-button-text-neutral-disabled` | `semantic.color.text.neutral.default.disabled` |
| `component.button.text.error.inverted.default` | `text-button-text-error-inverted` | `semantic.color.text.error.inverted.default` |
| `component.button.icon.brand.default.default` | `text-button-icon-brand` | `semantic.color.icon.brand.default.default` |
| `component.button.icon.brand.inverted.default` | `text-button-icon-brand-inverted` | `semantic.color.icon.brand.inverted.default` |
| `component.button.icon.neutral.default.default` | `text-button-icon-neutral` | `semantic.color.icon.neutral.default.default` |
| `component.button.icon.neutral.default.disabled` | `text-button-icon-neutral-disabled` | `semantic.color.icon.neutral.default.disabled` |
| `component.button.icon.error.inverted.default` | `text-button-icon-error-inverted` | `semantic.color.icon.error.inverted.default` |
| `component.button.border.neutral.strong.default` | `border-button-border-neutral-strong` | `semantic.color.border.neutral.strong.default` |
| `component.button.border.neutral.strong.disabled` | `border-button-border-neutral-strong-disabled` | `semantic.color.border.neutral.default.default` |
| `component.button.border.focus.default.default` | `outline-button-border-focus` | `semantic.color.border.focus.default.default` |
| `component.button.border-width.default` | `border-button-border-width-default` | `semantic.border-width.default` |
| `component.button.border-width.focus` | `outline-button-border-width-focus` | `semantic.border-width.focus` |
| `component.button.focus-offset` | `outline-offset-button-focus-offset` | `semantic.space.2xs` |
| `component.button.elevation.focus` | `shadow-button-elevation-focus` | `semantic.elevation.focus` |
| `component.button.radius` | `rounded-button-radius` | `semantic.radius.full` |
| `component.button.padding-x.sm` | `px-button-padding-x-sm` | `semantic.space.md` |
| `component.button.padding-x.md` | `px-button-padding-x-md` | `semantic.space.lg` |
| `component.button.padding-x.lg` | `px-button-padding-x-lg` | `semantic.space.xl` |
| `component.button.height.sm` | `h-button-height-sm` | `semantic.size.control.sm` |
| `component.button.height.md` | `h-button-height-md` | `semantic.size.control.md` |
| `component.button.height.lg` | `h-button-height-lg` | `semantic.size.control.lg` |
| `component.button.icon-size.sm` | `size-button-icon-size-sm` | `semantic.size.icon.sm` |
| `component.button.icon-size.md` | `size-button-icon-size-md` | `semantic.size.icon.md` |
| `component.button.icon-size.lg` | `size-button-icon-size-lg` | `semantic.size.icon.md` |
| `component.button.gap` | `gap-button-gap` | `semantic.space.sm` |
| `component.button.font-family` | `font-button-font-family` | `semantic.font-family.default` |
| `component.button.font-size.sm` | `text-button-font-size-sm` | `semantic.typography.label.font-size` |
| `component.button.font-size.md` | `text-button-font-size-md` | `semantic.typography.label.font-size` |
| `component.button.font-size.lg` | `text-button-font-size-lg` | `semantic.typography.body.font-size` |
| `component.button.line-height.sm` | `leading-button-line-height-sm` | `semantic.typography.label.line-height` |
| `component.button.line-height.md` | `leading-button-line-height-md` | `semantic.typography.label.line-height` |
| `component.button.line-height.lg` | `leading-button-line-height-lg` | `semantic.typography.body.line-height` |
| `component.button.font-weight` | `font-button-font-weight` | `semantic.typography.label.font-weight` |
| `component.button.icon-only.width.sm` | `w-button-icon-only-width-sm` | `semantic.size.control.sm` |
| `component.button.icon-only.width.md` | `w-button-icon-only-width-md` | `semantic.size.control.md` |
| `component.button.icon-only.width.lg` | `w-button-icon-only-width-lg` | `semantic.size.control.lg` |
| `component.button.icon-only.padding-x` | `px-button-icon-only-padding-x` | `semantic.space.none` |

### Input

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `component.input.gap` | `gap-input-gap` | `semantic.space.sm` |
| `component.input.font-family` | `font-input-font-family` | `semantic.font-family.default` |
| `component.input.label.text.neutral.default.default` | `text-input-label-text-neutral` | `semantic.color.text.neutral.default.default` |
| `component.input.label.text.error.default.default` | `text-input-label-text-error` | `semantic.color.text.error.default.default` |
| `component.input.label.font-size` | `text-input-label-font-size` | `semantic.typography.label.font-size` |
| `component.input.label.line-height` | `leading-input-label-line-height` | `semantic.typography.label.line-height` |
| `component.input.label.font-weight` | `font-input-label-font-weight` | `semantic.typography.label.font-weight` |
| `component.input.field.background.neutral.default.default` | `bg-input-field-background-neutral` | `semantic.color.background.neutral.default.default` |
| `component.input.field.background.neutral.default.disabled` | `bg-input-field-background-neutral-disabled` | `semantic.color.background.neutral.default.disabled` |
| `component.input.field.text.neutral.default.default` | `text-input-field-text-neutral` | `semantic.color.text.neutral.default.default` |
| `component.input.field.text.neutral.default.disabled` | `text-input-field-text-neutral-disabled` | `semantic.color.text.neutral.default.disabled` |
| `component.input.field.text.neutral.subtle.default` | `text-input-field-text-neutral-subtle` | `semantic.color.text.neutral.subtle.default` |
| `component.input.field.icon.neutral.subtle.default` | `text-input-field-icon-neutral-subtle` | `semantic.color.icon.neutral.subtle.default` |
| `component.input.field.border.neutral.strong.default` | `border-input-field-border-neutral-strong` | `semantic.color.border.neutral.strong.default` |
| `component.input.field.border.error.default.default` | `border-input-field-border-error` | `semantic.color.border.error.default.default` |
| `component.input.field.border.focus.default.default` | `outline-input-field-border-focus` | `semantic.color.border.focus.default.default` |
| `component.input.field.border-width.default` | `border-input-field-border-width-default` | `semantic.border-width.default` |
| `component.input.field.border-width.focus` | `outline-input-field-border-width-focus` | `semantic.border-width.focus` |
| `component.input.field.focus-offset` | `outline-offset-input-field-focus-offset` | `semantic.space.2xs` |
| `component.input.field.elevation.focus` | `shadow-input-field-elevation-focus` | `semantic.elevation.focus` |
| `component.input.field.radius` | `rounded-input-field-radius` | `semantic.radius.md` |
| `component.input.field.padding-x` | `px-input-field-padding-x` | `semantic.space.md` |
| `component.input.field.height.sm` | `h-input-field-height-sm` | `semantic.size.control.sm` |
| `component.input.field.height.md` | `h-input-field-height-md` | `semantic.size.control.md` |
| `component.input.field.height.lg` | `h-input-field-height-lg` | `semantic.size.control.lg` |
| `component.input.field.icon-size` | `size-input-field-icon-size` | `semantic.size.icon.md` |
| `component.input.field.gap` | `gap-input-field-gap` | `semantic.space.sm` |
| `component.input.field.font-size.sm` | `text-input-field-font-size-sm` | `semantic.typography.label.font-size` |
| `component.input.field.font-size.md` | `text-input-field-font-size-md` | `semantic.typography.label.font-size` |
| `component.input.field.font-size.lg` | `text-input-field-font-size-lg` | `semantic.typography.body.font-size` |
| `component.input.field.line-height.sm` | `leading-input-field-line-height-sm` | `semantic.typography.label.line-height` |
| `component.input.field.line-height.md` | `leading-input-field-line-height-md` | `semantic.typography.label.line-height` |
| `component.input.field.line-height.lg` | `leading-input-field-line-height-lg` | `semantic.typography.body.line-height` |
| `component.input.field.font-weight` | `font-input-field-font-weight` | `semantic.typography.body.font-weight` |
| `component.input.message.text.neutral.subtle.default` | `text-input-message-text-neutral-subtle` | `semantic.color.text.neutral.subtle.default` |
| `component.input.message.text.error.default.default` | `text-input-message-text-error` | `semantic.color.text.error.default.default` |
| `component.input.message.icon.error.default.default` | `text-input-message-icon-error` | `semantic.color.icon.error.default.default` |
| `component.input.message.gap` | `gap-input-message-gap` | `semantic.space.sm` |
| `component.input.message.icon-size` | `size-input-message-icon-size` | `semantic.size.icon.sm` |
| `component.input.message.font-size` | `text-input-message-font-size` | `semantic.typography.label.font-size` |
| `component.input.message.line-height` | `leading-input-message-line-height` | `semantic.typography.label.line-height` |
| `component.input.message.font-weight` | `font-input-message-font-weight` | `semantic.typography.body.font-weight` |

### Card

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `component.card.background.neutral.default.default` | `bg-card-background-neutral` | `semantic.color.background.neutral.default.default` |
| `component.card.background.neutral.subtle.default` | `bg-card-background-neutral-subtle` | `semantic.color.background.neutral.subtle.default` |
| `component.card.background.neutral.raised.default` | `bg-card-background-neutral-raised` | `semantic.color.background.neutral.raised.default` |
| `component.card.text.neutral.default.default` | `text-card-text-neutral` | `semantic.color.text.neutral.default.default` |
| `component.card.border.neutral.default.default` | `border-card-border-neutral` | `semantic.color.border.neutral.default.default` |
| `component.card.border-width` | `border-card-border-width` | `semantic.border-width.default` |
| `component.card.radius` | `rounded-card-radius` | `semantic.radius.xl` |
| `component.card.elevation` | `shadow-card-elevation` | `semantic.elevation.md` |
| `component.card.padding.sm` | `p-card-padding-sm` | `semantic.space.lg` |
| `component.card.padding.md` | `p-card-padding-md` | `semantic.space.xl` |
| `component.card.padding.lg` | `p-card-padding-lg` | `semantic.space.2xl` |
| `component.card.gap` | `gap-card-gap` | `semantic.space.lg` |
| `component.card.font-family` | `font-card-font-family` | `semantic.font-family.default` |
| `component.card.font-size` | `text-card-font-size` | `semantic.typography.body.font-size` |
| `component.card.line-height` | `leading-card-line-height` | `semantic.typography.body.line-height` |
| `component.card.font-weight` | `font-card-font-weight` | `semantic.typography.body.font-weight` |
| `component.card.header.gap` | `gap-card-header-gap` | `semantic.space.md` |
| `component.card.title.text.neutral.default.default` | `text-card-title-text-neutral` | `semantic.color.text.neutral.default.default` |
| `component.card.title.font-size` | `text-card-title-font-size` | `semantic.typography.title.font-size` |
| `component.card.title.line-height` | `leading-card-title-line-height` | `semantic.typography.title.line-height` |
| `component.card.title.font-weight` | `font-card-title-font-weight` | `semantic.typography.title.font-weight` |
| `component.card.description.text.neutral.subtle.default` | `text-card-description-text-neutral-subtle` | `semantic.color.text.neutral.subtle.default` |
| `component.card.description.font-size` | `text-card-description-font-size` | `semantic.typography.label.font-size` |
| `component.card.description.line-height` | `leading-card-description-line-height` | `semantic.typography.label.line-height` |
| `component.card.description.font-weight` | `font-card-description-font-weight` | `semantic.typography.body.font-weight` |
| `component.card.icon-box.background.brand.subtle.default` | `bg-card-icon-box-background-brand-subtle` | `semantic.color.background.brand.subtle.default` |
| `component.card.icon-box.icon.brand.default.default` | `text-card-icon-box-icon-brand` | `semantic.color.icon.brand.default.default` |
| `component.card.icon-box.radius` | `rounded-card-icon-box-radius` | `semantic.radius.md` |
| `component.card.icon-box.size` | `size-card-icon-box-size` | `semantic.size.icon-box.md` |
| `component.card.icon-box.icon-size` | `size-card-icon-box-icon-size` | `semantic.size.icon.lg` |
| `component.card.footer.gap` | `gap-card-footer-gap` | `semantic.space.sm` |

### Badge

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `component.badge.background.neutral.subtle.default` | `bg-badge-background-neutral-subtle` | `semantic.color.background.neutral.subtle.default` |
| `component.badge.background.info.subtle.default` | `bg-badge-background-info-subtle` | `semantic.color.background.info.subtle.default` |
| `component.badge.background.success.subtle.default` | `bg-badge-background-success-subtle` | `semantic.color.background.success.subtle.default` |
| `component.badge.background.warning.subtle.default` | `bg-badge-background-warning-subtle` | `semantic.color.background.warning.subtle.default` |
| `component.badge.background.error.subtle.default` | `bg-badge-background-error-subtle` | `semantic.color.background.error.subtle.default` |
| `component.badge.text.neutral.default.default` | `text-badge-text-neutral` | `semantic.color.text.neutral.default.default` |
| `component.badge.text.info.default.default` | `text-badge-text-info` | `semantic.color.text.info.default.default` |
| `component.badge.text.success.default.default` | `text-badge-text-success` | `semantic.color.text.success.default.default` |
| `component.badge.text.warning.default.default` | `text-badge-text-warning` | `semantic.color.text.warning.default.default` |
| `component.badge.text.error.default.default` | `text-badge-text-error` | `semantic.color.text.error.default.default` |
| `component.badge.icon.neutral.default.default` | `text-badge-icon-neutral` | `semantic.color.icon.neutral.default.default` |
| `component.badge.icon.info.default.default` | `text-badge-icon-info` | `semantic.color.icon.info.default.default` |
| `component.badge.icon.success.default.default` | `text-badge-icon-success` | `semantic.color.icon.success.default.default` |
| `component.badge.icon.warning.default.default` | `text-badge-icon-warning` | `semantic.color.icon.warning.default.default` |
| `component.badge.icon.error.default.default` | `text-badge-icon-error` | `semantic.color.icon.error.default.default` |
| `component.badge.border.neutral.default.default` | `border-badge-border-neutral` | `semantic.color.border.neutral.default.default` |
| `component.badge.border.info.subtle.default` | `border-badge-border-info-subtle` | `semantic.color.border.info.subtle.default` |
| `component.badge.border.success.subtle.default` | `border-badge-border-success-subtle` | `semantic.color.border.success.subtle.default` |
| `component.badge.border.warning.subtle.default` | `border-badge-border-warning-subtle` | `semantic.color.border.warning.subtle.default` |
| `component.badge.border.error.subtle.default` | `border-badge-border-error-subtle` | `semantic.color.border.error.subtle.default` |
| `component.badge.border-width` | `border-badge-border-width` | `semantic.border-width.default` |
| `component.badge.radius` | `rounded-badge-radius` | `semantic.radius.full` |
| `component.badge.padding-x.sm` | `px-badge-padding-x-sm` | `semantic.space.sm` |
| `component.badge.padding-x.md` | `px-badge-padding-x-md` | `semantic.space.md` |
| `component.badge.padding-y.sm` | `py-badge-padding-y-sm` | `semantic.space.2xs` |
| `component.badge.padding-y.md` | `py-badge-padding-y-md` | `semantic.space.xs` |
| `component.badge.icon-size.sm` | `size-badge-icon-size-sm` | `semantic.size.icon.sm` |
| `component.badge.icon-size.md` | `size-badge-icon-size-md` | `semantic.size.icon.sm` |
| `component.badge.gap` | `gap-badge-gap` | `semantic.space.xs` |
| `component.badge.font-family` | `font-badge-font-family` | `semantic.font-family.default` |
| `component.badge.font-size.sm` | `text-badge-font-size-sm` | `semantic.typography.caption.font-size` |
| `component.badge.font-size.md` | `text-badge-font-size-md` | `semantic.typography.label.font-size` |
| `component.badge.line-height.sm` | `leading-badge-line-height-sm` | `semantic.typography.caption.line-height` |
| `component.badge.line-height.md` | `leading-badge-line-height-md` | `semantic.typography.label.line-height` |
| `component.badge.font-weight` | `font-badge-font-weight` | `semantic.typography.label.font-weight` |

### Textarea

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `component.textarea.gap` | `gap-textarea-gap` | `semantic.space.sm` |
| `component.textarea.font-family` | `font-textarea-font-family` | `semantic.font-family.default` |
| `component.textarea.label.text.neutral.default.default` | `text-textarea-label-text-neutral` | `semantic.color.text.neutral.default.default` |
| `component.textarea.label.text.error.default.default` | `text-textarea-label-text-error` | `semantic.color.text.error.default.default` |
| `component.textarea.label.font-size` | `text-textarea-label-font-size` | `semantic.typography.label.font-size` |
| `component.textarea.label.line-height` | `leading-textarea-label-line-height` | `semantic.typography.label.line-height` |
| `component.textarea.label.font-weight` | `font-textarea-label-font-weight` | `semantic.typography.label.font-weight` |
| `component.textarea.field.background.neutral.default.default` | `bg-textarea-field-background-neutral` | `semantic.color.background.neutral.default.default` |
| `component.textarea.field.background.neutral.default.disabled` | `bg-textarea-field-background-neutral-disabled` | `semantic.color.background.neutral.default.disabled` |
| `component.textarea.field.text.neutral.default.default` | `text-textarea-field-text-neutral` | `semantic.color.text.neutral.default.default` |
| `component.textarea.field.text.neutral.default.disabled` | `text-textarea-field-text-neutral-disabled` | `semantic.color.text.neutral.default.disabled` |
| `component.textarea.field.text.neutral.subtle.default` | `text-textarea-field-text-neutral-subtle` | `semantic.color.text.neutral.subtle.default` |
| `component.textarea.field.border.neutral.strong.default` | `border-textarea-field-border-neutral-strong` | `semantic.color.border.neutral.strong.default` |
| `component.textarea.field.border.error.default.default` | `border-textarea-field-border-error` | `semantic.color.border.error.default.default` |
| `component.textarea.field.border.focus.default.default` | `outline-textarea-field-border-focus` | `semantic.color.border.focus.default.default` |
| `component.textarea.field.border-width.default` | `border-textarea-field-border-width-default` | `semantic.border-width.default` |
| `component.textarea.field.border-width.focus` | `outline-textarea-field-border-width-focus` | `semantic.border-width.focus` |
| `component.textarea.field.focus-offset` | `outline-offset-textarea-field-focus-offset` | `semantic.space.2xs` |
| `component.textarea.field.elevation.focus` | `shadow-textarea-field-elevation-focus` | `semantic.elevation.focus` |
| `component.textarea.field.radius` | `rounded-textarea-field-radius` | `semantic.radius.md` |
| `component.textarea.field.padding-x` | `px-textarea-field-padding-x` | `semantic.space.md` |
| `component.textarea.field.padding-y.sm` | `py-textarea-field-padding-y-sm` | `semantic.space.xs` |
| `component.textarea.field.padding-y.md` | `py-textarea-field-padding-y-md` | `semantic.space.sm` |
| `component.textarea.field.padding-y.lg` | `py-textarea-field-padding-y-lg` | `semantic.space.md` |
| `component.textarea.field.min-height.sm` | `min-h-textarea-field-min-height-sm` | `semantic.size.control.sm` |
| `component.textarea.field.min-height.md` | `min-h-textarea-field-min-height-md` | `semantic.size.control.md` |
| `component.textarea.field.min-height.lg` | `min-h-textarea-field-min-height-lg` | `semantic.size.control.lg` |
| `component.textarea.field.font-size.sm` | `text-textarea-field-font-size-sm` | `semantic.typography.label.font-size` |
| `component.textarea.field.font-size.md` | `text-textarea-field-font-size-md` | `semantic.typography.label.font-size` |
| `component.textarea.field.font-size.lg` | `text-textarea-field-font-size-lg` | `semantic.typography.body.font-size` |
| `component.textarea.field.line-height.sm` | `leading-textarea-field-line-height-sm` | `semantic.typography.label.line-height` |
| `component.textarea.field.line-height.md` | `leading-textarea-field-line-height-md` | `semantic.typography.label.line-height` |
| `component.textarea.field.line-height.lg` | `leading-textarea-field-line-height-lg` | `semantic.typography.body.line-height` |
| `component.textarea.field.font-weight` | `font-textarea-field-font-weight` | `semantic.typography.body.font-weight` |
| `component.textarea.message.text.neutral.subtle.default` | `text-textarea-message-text-neutral-subtle` | `semantic.color.text.neutral.subtle.default` |
| `component.textarea.message.text.error.default.default` | `text-textarea-message-text-error` | `semantic.color.text.error.default.default` |
| `component.textarea.message.icon.error.default.default` | `text-textarea-message-icon-error` | `semantic.color.icon.error.default.default` |
| `component.textarea.message.gap` | `gap-textarea-message-gap` | `semantic.space.sm` |
| `component.textarea.message.icon-size` | `size-textarea-message-icon-size` | `semantic.size.icon.sm` |
| `component.textarea.message.font-size` | `text-textarea-message-font-size` | `semantic.typography.label.font-size` |
| `component.textarea.message.line-height` | `leading-textarea-message-line-height` | `semantic.typography.label.line-height` |
| `component.textarea.message.font-weight` | `font-textarea-message-font-weight` | `semantic.typography.body.font-weight` |

### Dialog

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `component.dialog.font-family` | `font-dialog-font-family` | `semantic.font-family.default` |
| `component.dialog.backdrop.background.neutral.overlay.default` | `bg-dialog-backdrop-background-neutral-overlay` | `semantic.color.background.neutral.overlay.default` |
| `component.dialog.backdrop.padding` | `p-dialog-backdrop-padding` | `semantic.space.lg` |
| `component.dialog.background.neutral.raised.default` | `bg-dialog-background-neutral-raised` | `semantic.color.background.neutral.raised.default` |
| `component.dialog.radius` | `rounded-dialog-radius` | `semantic.radius.xl` |
| `component.dialog.elevation` | `shadow-dialog-elevation` | `semantic.elevation.lg` |
| `component.dialog.max-width` | `max-w-dialog-max-width` | `semantic.size.container.sm` |
| `component.dialog.padding-x` | `px-dialog-padding-x` | `semantic.space.xl` |
| `component.dialog.padding-y` | `py-dialog-padding-y` | `semantic.space.xl` |
| `component.dialog.gap` | `gap-dialog-gap` | `semantic.space.lg` |
| `component.dialog.header.gap` | `gap-dialog-header-gap` | `semantic.space.md` |
| `component.dialog.header.padding-x` | `px-dialog-header-padding-x` | `semantic.space.lg` |
| `component.dialog.title.text.neutral.default.default` | `text-dialog-title-text-neutral` | `semantic.color.text.neutral.default.default` |
| `component.dialog.title.font-size` | `text-dialog-title-font-size` | `semantic.typography.title.font-size` |
| `component.dialog.title.line-height` | `leading-dialog-title-line-height` | `semantic.typography.title.line-height` |
| `component.dialog.title.font-weight` | `font-dialog-title-font-weight` | `semantic.typography.title.font-weight` |
| `component.dialog.body.text.neutral.subtle.default` | `text-dialog-body-text-neutral-subtle` | `semantic.color.text.neutral.subtle.default` |
| `component.dialog.body.font-size` | `text-dialog-body-font-size` | `semantic.typography.body.font-size` |
| `component.dialog.body.line-height` | `leading-dialog-body-line-height` | `semantic.typography.body.line-height` |
| `component.dialog.body.font-weight` | `font-dialog-body-font-weight` | `semantic.typography.body.font-weight` |
| `component.dialog.footer.gap` | `gap-dialog-footer-gap` | `semantic.space.sm` |

### Toast

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `component.toast.font-family` | `font-toast-font-family` | `semantic.font-family.default` |
| `component.toast.viewport.padding` | `p-toast-viewport-padding` | `semantic.space.xl` |
| `component.toast.background.neutral.raised.default` | `bg-toast-background-neutral-raised` | `semantic.color.background.neutral.raised.default` |
| `component.toast.background.info.subtle.default` | `bg-toast-background-info-subtle` | `semantic.color.background.info.subtle.default` |
| `component.toast.background.success.subtle.default` | `bg-toast-background-success-subtle` | `semantic.color.background.success.subtle.default` |
| `component.toast.background.warning.subtle.default` | `bg-toast-background-warning-subtle` | `semantic.color.background.warning.subtle.default` |
| `component.toast.background.error.subtle.default` | `bg-toast-background-error-subtle` | `semantic.color.background.error.subtle.default` |
| `component.toast.text.neutral.default.default` | `text-toast-text-neutral` | `semantic.color.text.neutral.default.default` |
| `component.toast.icon.neutral.default.default` | `text-toast-icon-neutral` | `semantic.color.icon.neutral.default.default` |
| `component.toast.icon.info.default.default` | `text-toast-icon-info` | `semantic.color.icon.info.default.default` |
| `component.toast.icon.success.default.default` | `text-toast-icon-success` | `semantic.color.icon.success.default.default` |
| `component.toast.icon.warning.default.default` | `text-toast-icon-warning` | `semantic.color.icon.warning.default.default` |
| `component.toast.icon.error.default.default` | `text-toast-icon-error` | `semantic.color.icon.error.default.default` |
| `component.toast.border.neutral.default.default` | `border-toast-border-neutral` | `semantic.color.border.neutral.default.default` |
| `component.toast.border.info.subtle.default` | `border-toast-border-info-subtle` | `semantic.color.border.info.subtle.default` |
| `component.toast.border.success.subtle.default` | `border-toast-border-success-subtle` | `semantic.color.border.success.subtle.default` |
| `component.toast.border.warning.subtle.default` | `border-toast-border-warning-subtle` | `semantic.color.border.warning.subtle.default` |
| `component.toast.border.error.subtle.default` | `border-toast-border-error-subtle` | `semantic.color.border.error.subtle.default` |
| `component.toast.border-width` | `border-toast-border-width` | `semantic.border-width.default` |
| `component.toast.radius` | `rounded-toast-radius` | `semantic.radius.lg` |
| `component.toast.elevation` | `shadow-toast-elevation` | `semantic.elevation.lg` |
| `component.toast.max-width` | `max-w-toast-max-width` | `semantic.size.container.sm` |
| `component.toast.padding-x` | `px-toast-padding-x` | `semantic.space.lg` |
| `component.toast.padding-y` | `py-toast-padding-y` | `semantic.space.md` |
| `component.toast.gap` | `gap-toast-gap` | `semantic.space.md` |
| `component.toast.icon-size` | `size-toast-icon-size` | `semantic.size.icon.md` |
| `component.toast.font-size` | `text-toast-font-size` | `semantic.typography.label.font-size` |
| `component.toast.line-height` | `leading-toast-line-height` | `semantic.typography.label.line-height` |
| `component.toast.font-weight` | `font-toast-font-weight` | `semantic.typography.label.font-weight` |
| `component.toast.close.padding` | `p-toast-close-padding` | `semantic.space.sm` |
