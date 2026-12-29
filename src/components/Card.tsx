import type { Icon } from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'

const variants = {
  outlined: 'border-card-border-width border-card-border-neutral bg-card-background-neutral',
  elevated: 'bg-card-background-neutral-raised shadow-card-elevation',
  subtle: 'bg-card-background-neutral-subtle',
}

const paddings = {
  sm: 'p-card-padding-sm',
  md: 'p-card-padding-md',
  lg: 'p-card-padding-lg',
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
      className={`flex flex-col gap-card-gap rounded-card-radius font-card-font-family text-card-font-size leading-card-line-height font-card-font-weight text-card-text-neutral ${variants[variant]} ${paddings[padding]} ${className}`}
      {...props}
    >
      {(title || description || TitleIcon || aside) && (
        <div className="flex items-start gap-card-header-gap">
          {/* El tamaño del icono y el de su recuadro (size-10) todavía no tienen token. */}
          {TitleIcon && (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-card-icon-box-radius bg-card-icon-box-background-brand-subtle text-card-icon-box-icon-brand">
              <TitleIcon size={22} aria-hidden="true" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            {title && (
              <h3 className="text-card-title-font-size leading-card-title-line-height font-card-title-font-weight text-card-title-text-neutral">
                {title}
              </h3>
            )}
            {description && (
              <p className="text-card-description-font-size leading-card-description-line-height font-card-description-font-weight text-card-description-text-neutral-subtle">
                {description}
              </p>
            )}
          </div>
          {aside && <div className="shrink-0">{aside}</div>}
        </div>
      )}
      {children}
      {footer && <div className="mt-auto flex flex-wrap gap-card-footer-gap">{footer}</div>}
    </div>
  )
}
