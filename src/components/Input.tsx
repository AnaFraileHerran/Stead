import { IconAlertCircle, type Icon } from '@tabler/icons-react'
import { useId, type ComponentProps } from 'react'

const sizes = {
  sm: 'h-input-field-height-sm text-input-field-font-size-sm leading-input-field-line-height-sm',
  md: 'h-input-field-height-md text-input-field-font-size-md leading-input-field-line-height-md',
  lg: 'h-input-field-height-lg text-input-field-font-size-lg leading-input-field-line-height-lg',
}

/** El nombre del campo es su label, a la vista: con un aria-label se oiría otro distinto. */
type SinOtroNombre = { 'aria-label'?: never; 'aria-labelledby'?: never }

export type InputProps = Omit<ComponentProps<'input'>, 'size' | 'aria-label' | 'aria-labelledby'> & SinOtroNombre & {
  /** Nombre del campo. Siempre visible, y es el que lee el lector de pantalla. */
  label: string
  /** Ayuda debajo del campo. Se oculta si hay mensaje de error. */
  hint?: string
  /** Marca el campo como no válido, con el borde rojo. Si hay `errorMessage`, no hace falta. */
  invalid?: boolean
  /** Texto que explica el error y cómo arreglarlo. Si existe, el campo se marca como no válido. */
  errorMessage?: string
  size?: keyof typeof sizes
  /** Icono de Tabler dentro del campo, a la izquierda. */
  iconStart?: Icon
}

export function Input({
  label,
  hint,
  invalid = false,
  errorMessage,
  size = 'md',
  iconStart: LeadingIcon,
  id,
  required,
  className = '',
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const isInvalid = invalid || Boolean(errorMessage)
  const message = errorMessage || hint

  return (
    <div className={`flex flex-col gap-input-gap font-input-font-family ${className}`}>
      <label
        htmlFor={inputId}
        className="text-input-label-font-size leading-input-label-line-height font-input-label-font-weight text-input-label-text-neutral"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="text-input-label-text-error">
            {' '}
            *
          </span>
        )}
      </label>

      <div
        className={`flex items-center rounded-input-field-radius border-input-field-border-width-default bg-input-field-background-neutral has-focus-visible:outline-input-field-border-width-focus has-focus-visible:outline-offset-input-field-focus-offset has-focus-visible:outline-input-field-border-focus has-focus-visible:shadow-input-field-elevation-focus has-disabled:bg-input-field-background-neutral-disabled ${sizes[size]} ${isInvalid ? 'border-input-field-border-error' : 'border-input-field-border-neutral-strong'}`}
      >
        {LeadingIcon && (
          // Es un adorno: el nombre del campo es solo su label. Al pulsarlo se activa el campo.
          <span
            aria-hidden="true"
            onClick={(evento) => (evento.currentTarget.nextElementSibling as HTMLInputElement).focus()}
            className="flex h-full shrink-0 items-center pr-input-field-gap pl-input-field-padding-x text-input-field-icon-neutral-subtle"
          >
            <LeadingIcon className="size-input-field-icon-size" />
          </span>
        )}
        <input
          id={inputId}
          required={required}
          aria-invalid={isInvalid || undefined}
          aria-describedby={message ? messageId : undefined}
          className={`h-full w-full min-w-0 rounded-input-field-radius bg-transparent pr-input-field-padding-x font-input-field-font-weight text-input-field-text-neutral outline-none placeholder:text-input-field-text-neutral-subtle disabled:cursor-not-allowed disabled:text-input-field-text-neutral-disabled ${LeadingIcon ? '' : 'pl-input-field-padding-x'}`}
          {...props}
        />
      </div>

      {message && (
        <p
          id={messageId}
          className={`flex items-start gap-input-message-gap text-input-message-font-size leading-input-message-line-height font-input-message-font-weight ${errorMessage ? 'text-input-message-text-error' : 'text-input-message-text-neutral-subtle'}`}
        >
          {errorMessage && (
            // h-lh mide una línea de texto: así el icono queda centrado con la primera.
            <span className="flex h-lh shrink-0 items-center text-input-message-icon-error">
              <IconAlertCircle aria-hidden="true" className="size-input-message-icon-size" />
            </span>
          )}
          {message}
        </p>
      )}
    </div>
  )
}
