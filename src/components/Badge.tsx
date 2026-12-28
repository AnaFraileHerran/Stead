import type { Icon } from '@tabler/icons-react'
import type { ComponentProps } from 'react'

const variants = {
  neutral: 'bg-slate-100 text-slate-700',
  info: 'bg-sky-100 text-sky-800',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-amber-100 text-amber-900',
  danger: 'bg-red-100 text-red-800',
}

const sizes = {
  sm: 'gap-1 px-2 py-0.5 text-xs',
  md: 'gap-1.5 px-2.5 py-1 text-sm',
}

const iconSizes = { sm: 14, md: 16 }

export type BadgeProps = ComponentProps<'span'> & {
  /** Significado del estado, no el color. */
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  /** Icono de Tabler antes del texto. */
  icon?: Icon
}

export function Badge({
  variant = 'neutral',
  size = 'sm',
  icon: BadgeIcon,
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium whitespace-nowrap ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {BadgeIcon && <BadgeIcon size={iconSizes[size]} aria-hidden="true" />}
      {children}
    </span>
  )
}
