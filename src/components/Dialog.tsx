import { IconX } from '@tabler/icons-react'
import { useId, useLayoutEffect, useRef, type ComponentProps, type ReactNode } from 'react'
import { Button } from './Button'

/** El nombre del diálogo es su título, a la vista: con un aria-label se oiría otro distinto. */
type SinOtroNombre = { 'aria-label'?: never; 'aria-labelledby'?: never }

export type DialogProps = Omit<
  ComponentProps<'dialog'>,
  'ref' | 'open' | 'onClose' | 'onCancel' | 'onClick' | 'onPointerDown' | 'title' | 'aria-label' | 'aria-labelledby'
> & SinOtroNombre & {
  /** `true` si el diálogo está abierto. Lo decide la pantalla. */
  open: boolean
  /** Lo que pasa al cerrarlo con la X, con Esc o pulsando fuera. Tiene que poner `open` en `false`. */
  onClose: () => void
  /** Título del diálogo. Siempre visible, y es el nombre que lee el lector de pantalla. */
  title: string
  /** El contenido, debajo del título. */
  children?: ReactNode
  /** Acciones al final, a la derecha: uno o dos Button. */
  footer?: ReactNode
}

/** Interrumpe para pedir una decisión o un dato corto, como confirmar que se borra una receta. */
export function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
  className = '',
  ...props
}: DialogProps) {
  const titleId = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const pulsadoFuera = useRef(false)

  // showModal deja inactivo el resto de la pantalla y mete el foco dentro; close lo devuelve a donde estaba.
  useLayoutEffect(() => {
    const elemento = dialog.current
    if (!open || !elemento) return
    elemento.showModal()
    return () => elemento.close()
  }, [open])

  return (
    <dialog
      {...props}
      ref={dialog}
      aria-labelledby={titleId}
      // Esc: lo cierra la pantalla, con onClose, igual que la X.
      onCancel={(evento) => {
        if (evento.target !== evento.currentTarget) return
        evento.preventDefault()
        onClose()
      }}
      // Por si lo cierra el navegador por su cuenta: la pantalla tiene que enterarse.
      onClose={(evento) => {
        if (evento.target === evento.currentTarget && !evento.currentTarget.open && open) onClose()
      }}
      // Solo cuenta si se pulsa y se suelta fuera: así no se cierra al seleccionar un texto y pasarse.
      onPointerDown={(evento) => {
        pulsadoFuera.current = evento.target === evento.currentTarget
      }}
      onClick={(evento) => {
        if (evento.target === evento.currentTarget && pulsadoFuera.current) onClose()
      }}
      className={`fixed inset-0 h-full max-h-none w-full max-w-none items-center justify-center bg-transparent p-dialog-backdrop-padding font-dialog-font-family backdrop:bg-dialog-backdrop-background-neutral-overlay open:flex ${className}`}
    >
      <div className="flex max-h-full w-full max-w-dialog-max-width flex-col gap-dialog-gap overflow-y-auto rounded-dialog-radius bg-dialog-background-neutral-raised py-dialog-padding-y shadow-dialog-elevation">
        <div className="flex items-start justify-between gap-dialog-header-gap pr-dialog-header-padding-x pl-dialog-padding-x text-dialog-title-font-size leading-dialog-title-line-height">
          <h2
            id={titleId}
            className="min-w-0 font-dialog-title-font-weight wrap-break-word text-dialog-title-text-neutral"
          >
            {title}
          </h2>
          {/* h-lh mide una línea del título: así la X queda centrada con la primera. */}
          <span className="flex h-lh shrink-0 items-center">
            <Button variant="ghost" size="sm" iconStart={IconX} aria-label="Cerrar" onClick={onClose} />
          </span>
        </div>

        {children != null && (
          <div className="px-dialog-padding-x text-dialog-body-font-size leading-dialog-body-line-height font-dialog-body-font-weight text-dialog-body-text-neutral-subtle">
            {children}
          </div>
        )}

        {footer != null && (
          <div className="flex flex-wrap justify-end gap-dialog-footer-gap px-dialog-padding-x">{footer}</div>
        )}
      </div>
    </dialog>
  )
}
