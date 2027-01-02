import { IconAlertCircle } from '@tabler/icons-react'
import { useId, type ComponentProps } from 'react'

const sizes = {
  sm: 'min-h-textarea-field-min-height-sm py-textarea-field-padding-y-sm text-textarea-field-font-size-sm leading-textarea-field-line-height-sm',
  md: 'min-h-textarea-field-min-height-md py-textarea-field-padding-y-md text-textarea-field-font-size-md leading-textarea-field-line-height-md',
  lg: 'min-h-textarea-field-min-height-lg py-textarea-field-padding-y-lg text-textarea-field-font-size-lg leading-textarea-field-line-height-lg',
}

/** El nombre del campo es su label, a la vista: con un aria-label se oiría otro distinto. */
type SinOtroNombre = { 'aria-label'?: never; 'aria-labelledby'?: never }

export type TextareaProps = Omit<ComponentProps<'textarea'>, 'aria-label' | 'aria-labelledby'> & SinOtroNombre & {
  /** Nombre del campo. Siempre visible, y es el que lee el lector de pantalla. */
  label: string
  /** Ayuda debajo del campo. Se oculta si hay mensaje de error. */
  hint?: string
  /** Marca el campo como no válido, con el borde rojo. Si hay `errorMessage`, no hace falta. */
  invalid?: boolean
  /** Texto que explica el error y cómo arreglarlo. Si existe, el campo se marca como no válido. */
  errorMessage?: string
  size?: keyof typeof sizes
  /** Líneas que se ven al principio. Después, la persona puede agrandar el campo. */
  rows?: number
}

/** Recoge un texto de varias líneas, como los síntomas que la persona cuenta antes de una cita. */
export function Textarea({
  label,
  hint,
  invalid = false,
  errorMessage,
  size = 'md',
  rows = 4,
  id,
  required,
  className = '',
  ...props
}: TextareaProps) {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const messageId = `${textareaId}-message`
  const isInvalid = invalid || Boolean(errorMessage)
  const message = errorMessage || hint

  return (
    <div className={`flex flex-col gap-textarea-gap font-textarea-font-family ${className}`}>
      <label
        htmlFor={textareaId}
        className="text-textarea-label-font-size leading-textarea-label-line-height font-textarea-label-font-weight text-textarea-label-text-neutral"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="text-textarea-label-text-error">
            {' '}
            *
          </span>
        )}
      </label>

      <textarea
        id={textareaId}
        rows={rows}
        required={required}
        aria-invalid={isInvalid || undefined}
        aria-describedby={message ? messageId : undefined}
        className={`w-full resize-y rounded-textarea-field-radius border-textarea-field-border-width-default bg-textarea-field-background-neutral px-textarea-field-padding-x font-textarea-field-font-weight text-textarea-field-text-neutral placeholder:text-textarea-field-text-neutral-subtle focus-visible:outline-textarea-field-border-width-focus focus-visible:outline-offset-textarea-field-focus-offset focus-visible:outline-textarea-field-border-focus focus-visible:shadow-textarea-field-elevation-focus disabled:cursor-not-allowed disabled:resize-none disabled:bg-textarea-field-background-neutral-disabled disabled:text-textarea-field-text-neutral-disabled ${sizes[size]} ${isInvalid ? 'border-textarea-field-border-error' : 'border-textarea-field-border-neutral-strong'}`}
        {...props}
      />

      {message && (
        <p
          id={messageId}
          className={`flex items-start gap-textarea-message-gap text-textarea-message-font-size leading-textarea-message-line-height font-textarea-message-font-weight ${errorMessage ? 'text-textarea-message-text-error' : 'text-textarea-message-text-neutral-subtle'}`}
        >
          {errorMessage && (
            // h-lh mide una línea de texto: así el icono queda centrado con la primera.
            <span className="flex h-lh shrink-0 items-center text-textarea-message-icon-error">
              <IconAlertCircle aria-hidden="true" className="size-textarea-message-icon-size" />
            </span>
          )}
          {message}
        </p>
      )}
    </div>
  )
}
