import type { Icon } from '@tabler/icons-react'
import type { ComponentProps } from 'react'

const variants = {
  neutral: 'border-slate-200 bg-slate-50 text-slate-700',
  info: 'border-sky-200 bg-sky-50 text-sky-800',
  success: 'border-green-200 bg-green-50 text-green-800',
  warning: 'border-amber-200 bg-amber-50 text-amber-900',
  danger: 'border-red-200 bg-red-50 text-red-900',
}

const sizes = {
  sm: 'gap-1 px-2 py-0.5 text-xs',
  md: 'gap-1.5 px-2.5 py-1 text-sm',
}

const iconSizes = { sm: 14, md: 16 }

export type BadgeProps = ComponentProps<'span'> & {
  /** Variante según lo que comunica: información, éxito, aviso o peligro. */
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
      className={`inline-flex items-center rounded-full border font-medium whitespace-nowrap ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {BadgeIcon && <BadgeIcon size={iconSizes[size]} aria-hidden="true" />}
      {children}
    </span>
  )
}
