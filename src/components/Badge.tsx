import type { Icon } from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'

const variants = {
  neutral:
    'border-badge-border-neutral bg-badge-background-neutral-subtle text-badge-text-neutral',
  info:
    'border-badge-border-info-subtle bg-badge-background-info-subtle text-badge-text-info',
  success:
    'border-badge-border-success-subtle bg-badge-background-success-subtle text-badge-text-success',
  warning:
    'border-badge-border-warning-subtle bg-badge-background-warning-subtle text-badge-text-warning',
  error:
    'border-badge-border-error-subtle bg-badge-background-error-subtle text-badge-text-error',
}

const iconColors = {
  neutral: 'text-badge-icon-neutral',
  info: 'text-badge-icon-info',
  success: 'text-badge-icon-success',
  warning: 'text-badge-icon-warning',
  error: 'text-badge-icon-error',
}

const sizes = {
  sm: 'px-badge-padding-x-sm py-badge-padding-y-sm text-badge-font-size-sm leading-badge-line-height-sm',
  md: 'px-badge-padding-x-md py-badge-padding-y-md text-badge-font-size-md leading-badge-line-height-md',
}

const iconSizes = { sm: 'size-badge-icon-size-sm', md: 'size-badge-icon-size-md' }

export type BadgeProps = ComponentProps<'span'> & {
  /** Texto de la etiqueta. Es obligatorio: el icono solo no lo lee el lector de pantalla. */
  children: ReactNode
  /** Variante según lo que comunica: información, éxito, aviso o error. */
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  /** Icono de Tabler antes del texto. Es decorativo: el texto ya dice lo que significa. */
  iconStart?: Icon
}

export function Badge({
  variant = 'neutral',
  size = 'sm',
  iconStart: BadgeIcon,
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-badge-gap rounded-badge-radius border-badge-border-width font-badge-font-family font-badge-font-weight whitespace-nowrap ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {BadgeIcon && (
        <BadgeIcon aria-hidden="true" className={`shrink-0 ${iconSizes[size]} ${iconColors[variant]}`} />
      )}
      {children}
    </span>
  )
}
