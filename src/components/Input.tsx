import { IconAlertCircle, type Icon } from '@tabler/icons-react'
import { useId, type ComponentProps } from 'react'

const sizes = {
  sm: 'h-8 text-input-field-font-size-sm leading-input-field-line-height-sm',
  md: 'h-10 text-input-field-font-size-md leading-input-field-line-height-md',
  lg: 'h-12 text-input-field-font-size-lg leading-input-field-line-height-lg',
}

// La altura (h-8, h-10, h-12) y el tamaño de los iconos todavía no tienen token.
const iconSizes = { field: 18, message: 16 }

export type InputProps = Omit<ComponentProps<'input'>, 'size'> & {
  /** Nombre del campo. Siempre visible. */
  label: string
  /** Ayuda debajo del campo. Se oculta si hay error. */
  hint?: string
  /** Mensaje de error. Si existe, el campo se marca en rojo. */
  error?: string
  size?: keyof typeof sizes
  /** Icono de Tabler dentro del campo, a la izquierda. */
  icon?: Icon
}

export function Input({
  label,
  hint,
  error,
  size = 'md',
  icon: LeadingIcon,
  id,
  required,
  className = '',
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const message = error || hint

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
        className={`flex items-center rounded-input-field-radius border-input-field-border-width-default bg-input-field-background-neutral has-focus-visible:outline-input-field-border-width-focus has-focus-visible:outline-offset-input-field-focus-offset has-focus-visible:outline-input-field-border-focus has-disabled:bg-input-field-background-neutral-disabled ${sizes[size]} ${error ? 'border-input-field-border-error' : 'border-input-field-border-neutral-strong'}`}
      >
        {LeadingIcon && (
          // Es una etiqueta para que, al pulsar el icono, se active el campo.
          <label
            htmlFor={inputId}
            className="flex h-full shrink-0 items-center pr-input-field-gap pl-input-field-padding-x text-input-field-icon-neutral-subtle"
          >
            <LeadingIcon size={iconSizes.field} aria-hidden="true" />
          </label>
        )}
        <input
          id={inputId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={`h-full w-full min-w-0 rounded-input-field-radius bg-transparent pr-input-field-padding-x font-input-field-font-weight text-input-field-text-neutral outline-none placeholder:text-input-field-text-neutral-subtle disabled:cursor-not-allowed disabled:text-input-field-text-neutral-disabled ${LeadingIcon ? '' : 'pl-input-field-padding-x'}`}
          {...props}
        />
      </div>

      {message && (
        <p
          id={messageId}
          className={`flex items-start gap-input-message-gap text-input-message-font-size leading-input-message-line-height font-input-message-font-weight ${error ? 'text-input-message-text-error' : 'text-input-message-text-neutral-subtle'}`}
        >
          {error && (
            // h-lh mide una línea de texto: así el icono queda centrado con la primera.
            <span className="flex h-lh shrink-0 items-center text-input-message-icon-error">
              <IconAlertCircle size={iconSizes.message} aria-hidden="true" />
            </span>
          )}
          {message}
        </p>
      )}
    </div>
  )
}
