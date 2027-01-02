import { IconLoader2, type Icon } from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'

const variants = {
  primary:
    'bg-button-background-brand text-button-text-brand-inverted hover:bg-button-background-brand-hover active:bg-button-background-brand-pressed aria-disabled:bg-button-background-neutral-disabled',
  secondary:
    'border-button-border-width-default border-button-border-neutral-strong bg-button-background-neutral text-button-text-neutral hover:bg-button-background-neutral-hover active:bg-button-background-neutral-pressed aria-disabled:border-button-border-neutral-strong-disabled aria-disabled:bg-button-background-neutral-disabled',
  ghost:
    'text-button-text-brand hover:bg-button-background-neutral-hover active:bg-button-background-neutral-pressed',
  error:
    'bg-button-background-error text-button-text-error-inverted hover:bg-button-background-error-hover active:bg-button-background-error-pressed aria-disabled:bg-button-background-neutral-disabled',
}

const iconColors = {
  primary: 'text-button-icon-brand-inverted',
  secondary: 'text-button-icon-neutral',
  ghost: 'text-button-icon-brand',
  error: 'text-button-icon-error-inverted',
}

const sizes = {
  sm: 'h-button-height-sm text-button-font-size-sm leading-button-line-height-sm',
  md: 'h-button-height-md text-button-font-size-md leading-button-line-height-md',
  lg: 'h-button-height-lg text-button-font-size-lg leading-button-line-height-lg',
}

const paddings = {
  sm: 'px-button-padding-x-sm',
  md: 'px-button-padding-x-md',
  lg: 'px-button-padding-x-lg',
}

/** El botón de solo icono es igual de ancho que de alto. */
const iconOnlyWidths = {
  sm: 'w-button-icon-only-width-sm',
  md: 'w-button-icon-only-width-md',
  lg: 'w-button-icon-only-width-lg',
}

const iconSizes = {
  sm: 'size-button-icon-size-sm',
  md: 'size-button-icon-size-md',
  lg: 'size-button-icon-size-lg',
}

/** Un botón tiene siempre un nombre que lee el lector de pantalla: su texto o, si es solo un icono, su aria-label. */
type Nombre =
  | { children: ReactNode; 'aria-label'?: string }
  | { children?: never; 'aria-label': string }

export type ButtonProps = Omit<ComponentProps<'button'>, 'children' | 'aria-label'> & Nombre & {
  /** Importancia de la acción. */
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  /** Icono de Tabler antes del texto. Si el botón es solo este icono, lleva también `aria-label`. */
  iconStart?: Icon
  /** Icono de Tabler después del texto. */
  iconEnd?: Icon
  /** Muestra un indicador de carga y bloquea el botón, que conserva el foco del teclado. */
  isLoading?: boolean
  /** Ocupa todo el ancho disponible. */
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  iconStart,
  iconEnd: IconEnd,
  isLoading = false,
  fullWidth = false,
  disabled,
  type = 'button',
  onClick,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const IconStart = isLoading ? IconLoader2 : iconStart
  const iconOnly = children == null && !(IconStart && IconEnd)
  // Solo se pone un margen y un ancho, para que no compitan dos clases.
  const padding = iconOnly ? 'px-button-icon-only-padding-x' : paddings[size]
  const width = fullWidth ? 'w-full' : iconOnly ? iconOnlyWidths[size] : ''
  const iconClass = `shrink-0 ${iconSizes[size]} ${iconColors[variant]} group-aria-disabled/button:text-button-icon-neutral-disabled`

  return (
    <button
      type={type}
      disabled={disabled}
      // Mientras carga no se usa «disabled», que le quitaría el foco a quien lo acaba de pulsar con el teclado.
      aria-disabled={disabled || isLoading || undefined}
      aria-busy={isLoading || undefined}
      className={`group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-button-gap rounded-button-radius font-button-font-family font-button-font-weight whitespace-nowrap transition-colors focus-visible:outline-button-border-width-focus focus-visible:outline-offset-button-focus-offset focus-visible:outline-button-border-focus focus-visible:shadow-button-elevation-focus aria-disabled:pointer-events-none aria-disabled:text-button-text-neutral-disabled ${variants[variant]} ${sizes[size]} ${padding} ${width} ${className}`}
      onClick={isLoading ? (evento) => evento.preventDefault() : onClick}
      {...props}
    >
      {IconStart && (
        <IconStart
          aria-hidden="true"
          className={`${iconClass} ${isLoading ? 'animate-spin motion-reduce:animate-none' : ''}`}
        />
      )}
      {children}
      {IconEnd && (
        <IconEnd aria-hidden="true" className={iconClass} />
      )}
    </button>
  )
}
