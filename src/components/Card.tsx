import type { Icon } from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'

const variants = {
  outlined: 'border-card-border-width border-card-border-neutral bg-card-background-neutral',
  elevated: 'bg-card-background-neutral-raised shadow-card-elevation',
  subtle: 'bg-card-background-neutral-subtle',
}

const sizes = {
  sm: 'p-card-padding-sm',
  md: 'p-card-padding-md',
  lg: 'p-card-padding-lg',
}

export type CardProps = Omit<ComponentProps<'div'>, 'title'> & {
  variant?: keyof typeof variants
  /** Talla de la tarjeta: cambia el espacio interior. */
  size?: keyof typeof sizes
  title?: string
  /**
   * Nivel de encabezado del título (2 es h2). Se elige por el orden de la pantalla: uno más que el
   * encabezado que tiene encima. El tamaño de la letra no cambia.
   */
  headingLevel?: 2 | 3 | 4 | 5 | 6
  description?: string
  /** Icono de Tabler junto al título. Es decorativo: lo que signifique tiene que estar también en el texto. */
  iconStart?: Icon
  /** Elemento arriba a la derecha, por ejemplo un Badge. */
  aside?: ReactNode
  /** Zona inferior, por ejemplo para botones. */
  footer?: ReactNode
}

export function Card({
  variant = 'outlined',
  size = 'md',
  title,
  headingLevel = 3,
  description,
  iconStart: TitleIcon,
  aside,
  footer,
  className = '',
  children,
  ...props
}: CardProps) {
  const Title = `h${headingLevel}` as const

  return (
    <div
      className={`flex flex-col gap-card-gap rounded-card-radius font-card-font-family text-card-font-size leading-card-line-height font-card-font-weight text-card-text-neutral ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {(title || description || TitleIcon || aside) && (
        <div className="flex items-start gap-card-header-gap">
          {TitleIcon && (
            <span className="flex size-card-icon-box-size shrink-0 items-center justify-center rounded-card-icon-box-radius bg-card-icon-box-background-brand-subtle text-card-icon-box-icon-brand">
              <TitleIcon aria-hidden="true" className="size-card-icon-box-icon-size" />
            </span>
          )}
          {/* Si la palabra más larga del título no cabe junto a «aside», «aside» baja a la línea siguiente. */}
          <div className="flex min-w-0 flex-1 flex-wrap items-start gap-card-header-gap">
            <div className="max-w-full flex-1 wrap-break-word">
              {title && (
                <Title className="text-card-title-font-size leading-card-title-line-height font-card-title-font-weight text-card-title-text-neutral">
                  {title}
                </Title>
              )}
              {description && (
                <p className="text-card-description-font-size leading-card-description-line-height font-card-description-font-weight text-card-description-text-neutral-subtle">
                  {description}
                </p>
              )}
            </div>
            {aside && <div className="shrink-0">{aside}</div>}
          </div>
        </div>
      )}
      {children}
      {footer && <div className="mt-auto flex flex-wrap gap-card-footer-gap">{footer}</div>}
    </div>
  )
}
