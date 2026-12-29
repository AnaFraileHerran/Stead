import { IconLoader2, type Icon } from '@tabler/icons-react'
import type { ComponentProps } from 'react'

const variants = {
  primary:
    'bg-button-background-brand text-button-text-brand-inverted hover:bg-button-background-brand-hover active:bg-button-background-brand-pressed disabled:bg-button-background-neutral-disabled',
  secondary:
    'border-button-border-width-default border-button-border-neutral-strong bg-button-background-neutral text-button-text-neutral hover:bg-button-background-neutral-hover active:bg-button-background-neutral-pressed disabled:border-button-border-neutral-strong-disabled disabled:bg-button-background-neutral-disabled',
  ghost:
    'text-button-text-brand hover:bg-button-background-neutral-hover active:bg-button-background-neutral-pressed',
  danger:
    'bg-button-background-error text-button-text-error-inverted hover:bg-button-background-error-hover active:bg-button-background-error-pressed disabled:bg-button-background-neutral-disabled',
}

const iconColors = {
  primary: 'text-button-icon-brand-inverted',
  secondary: 'text-button-icon-neutral',
  ghost: 'text-button-icon-brand',
  danger: 'text-button-icon-error-inverted',
}

const sizes = {
  sm: 'h-8 px-button-padding-x-sm text-button-font-size-sm leading-button-line-height-sm',
  md: 'h-10 px-button-padding-x-md text-button-font-size-md leading-button-line-height-md',
  lg: 'h-12 px-button-padding-x-lg text-button-font-size-lg leading-button-line-height-lg',
}

// La altura (h-8, h-10, h-12) y el tamaño de los iconos todavía no tienen token.
const iconSizes = { sm: 16, md: 18, lg: 20 }

export type ButtonProps = ComponentProps<'button'> & {
  /** Importancia de la acción. */
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  /** Icono de Tabler antes del texto. */
  iconLeft?: Icon
  /** Icono de Tabler después del texto. */
  iconRight?: Icon
  /** Muestra un indicador de carga y bloquea el botón. */
  loading?: boolean
  /** Ocupa todo el ancho disponible. */
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight: IconRight,
  loading = false,
  fullWidth = false,
  disabled,
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const IconLeft = loading ? IconLoader2 : iconLeft
  const iconColor = `${iconColors[variant]} group-disabled/button:text-button-icon-neutral-disabled`

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-button-gap rounded-button-radius font-button-font-family font-button-font-weight whitespace-nowrap transition-colors focus-visible:outline-button-border-width-focus focus-visible:outline-offset-button-focus-offset focus-visible:outline-button-border-focus disabled:pointer-events-none disabled:text-button-text-neutral-disabled ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {IconLeft && (
        <IconLeft
          size={iconSizes[size]}
          aria-hidden="true"
          className={`${iconColor} ${loading ? 'animate-spin motion-reduce:animate-none' : ''}`}
        />
      )}
      {children}
      {IconRight && (
        <IconRight size={iconSizes[size]} aria-hidden="true" className={iconColor} />
      )}
    </button>
  )
}
