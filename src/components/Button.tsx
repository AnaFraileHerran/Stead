import { IconLoader2, type Icon } from '@tabler/icons-react'
import type { ComponentProps } from 'react'

const variants = {
  primary: 'bg-teal-700 text-white hover:bg-teal-800 active:bg-teal-900',
  secondary:
    'border border-slate-500 bg-white text-slate-800 hover:bg-slate-50 active:bg-slate-100',
  ghost: 'text-teal-800 hover:bg-teal-50 active:bg-teal-100',
  danger: 'bg-red-700 text-white hover:bg-red-800 active:bg-red-900',
}

const sizes = {
  sm: 'h-8 gap-1.5 px-3 text-sm',
  md: 'h-10 gap-2 px-4 text-sm',
  lg: 'h-12 gap-2 px-6 text-base',
}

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

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {IconLeft && (
        <IconLeft
          size={iconSizes[size]}
          aria-hidden="true"
          className={
            loading ? 'animate-spin motion-reduce:animate-none' : undefined
          }
        />
      )}
      {children}
      {IconRight && <IconRight size={iconSizes[size]} aria-hidden="true" />}
    </button>
  )
}
