import {
  IconAlertCircle,
  IconAlertTriangle,
  IconBell,
  IconCircleCheck,
  IconInfoCircle,
  IconX,
} from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'
import { Button } from './Button'

const variants = {
  neutral: 'border-toast-border-neutral bg-toast-background-neutral-raised',
  info: 'border-toast-border-info-subtle bg-toast-background-info-subtle',
  success: 'border-toast-border-success-subtle bg-toast-background-success-subtle',
  warning: 'border-toast-border-warning-subtle bg-toast-background-warning-subtle',
  error: 'border-toast-border-error-subtle bg-toast-background-error-subtle',
}

const icons = {
  neutral: { Icon: IconBell, color: 'text-toast-icon-neutral' },
  info: { Icon: IconInfoCircle, color: 'text-toast-icon-info' },
  success: { Icon: IconCircleCheck, color: 'text-toast-icon-success' },
  warning: { Icon: IconAlertTriangle, color: 'text-toast-icon-warning' },
  error: { Icon: IconAlertCircle, color: 'text-toast-icon-error' },
}

export type ToastProps = Omit<ComponentProps<'div'>, 'role' | 'children'> & {
  /** `true` si el aviso se ve. Lo decide la pantalla: no desaparece solo. */
  open: boolean
  /** Lo que comunica el aviso. Cada una tiene su color y su icono. */
  variant?: keyof typeof variants
  /** Lo que pasa al pulsar la X. Si no se indica, no hay X y el aviso lo quita la pantalla. */
  onClose?: () => void
  /** El texto del aviso: una frase corta. */
  children: ReactNode
}

/** Confirma algo que acaba de pasar, sin interrumpir, como que se ha marcado una toma. */
export function Toast({
  open,
  variant = 'neutral',
  onClose,
  className = '',
  children,
  ...props
}: ToastProps) {
  const { Icon, color } = icons[variant]
  const padding = onClose
    ? 'py-toast-close-padding pr-toast-close-padding pl-toast-padding-x'
    : 'px-toast-padding-x py-toast-padding-y'
  const caja = `pointer-events-auto flex max-w-toast-max-width items-center gap-toast-gap rounded-toast-radius border-toast-border-width font-toast-font-family shadow-toast-elevation ${variants[variant]} ${padding}`

  return (
    // Ocupa el ancho de la pantalla, pero deja pulsar lo que tiene debajo.
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-0 flex justify-center p-toast-viewport-padding ${className}`}
      {...props}
    >
      <div className={open ? caja : undefined}>
        {/* Existe también con el aviso cerrado: un lector de pantalla solo lee lo que aparece dentro de una zona que ya conoce. */}
        <div
          role={variant === 'warning' || variant === 'error' ? 'alert' : 'status'}
          className="flex min-w-0 items-start gap-toast-gap text-toast-font-size leading-toast-line-height font-toast-font-weight text-toast-text-neutral"
        >
          {open && (
            <>
              <span className={`flex h-lh shrink-0 items-center ${color}`}>
                <Icon aria-hidden="true" className="size-toast-icon-size" />
              </span>
              <span className="min-w-0 wrap-break-word">{children}</span>
            </>
          )}
        </div>
        {open && onClose && (
          <Button variant="ghost" size="sm" iconStart={IconX} aria-label="Cerrar aviso" onClick={onClose} />
        )}
      </div>
    </div>
  )
}
