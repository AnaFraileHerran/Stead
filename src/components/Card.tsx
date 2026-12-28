import type { Icon } from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'

const variants = {
  outlined: 'border border-slate-200 bg-white',
  elevated: 'bg-white shadow-md',
  subtle: 'bg-slate-100',
}

const paddings = {
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
}

export type CardProps = Omit<ComponentProps<'div'>, 'title'> & {
  variant?: keyof typeof variants
  /** Espacio interior. */
  padding?: keyof typeof paddings
  title?: string
  description?: string
  /** Icono de Tabler junto al título. */
  icon?: Icon
  /** Elemento arriba a la derecha, por ejemplo un Badge. */
  aside?: ReactNode
  /** Zona inferior, por ejemplo para botones. */
  footer?: ReactNode
}

export function Card({
  variant = 'outlined',
  padding = 'md',
  title,
  description,
  icon: TitleIcon,
  aside,
  footer,
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`flex flex-col gap-4 rounded-xl text-slate-800 ${variants[variant]} ${paddings[padding]} ${className}`}
      {...props}
    >
      {(title || description || TitleIcon || aside) && (
        <div className="flex items-start gap-3">
          {TitleIcon && (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
              <TitleIcon size={22} aria-hidden="true" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            {title && <h3 className="font-semibold text-slate-900">{title}</h3>}
            {description && (
              <p className="text-sm text-slate-600">{description}</p>
            )}
          </div>
          {aside && <div className="shrink-0">{aside}</div>}
        </div>
      )}
      {children}
      {footer && <div className="mt-auto flex flex-wrap gap-2">{footer}</div>}
    </div>
  )
}
