import { IconAlertCircle, type Icon } from '@tabler/icons-react'
import { useId, type ComponentProps } from 'react'

const sizes = {
  sm: 'h-8 text-sm',
  md: 'h-10 text-sm',
  lg: 'h-12 text-base',
}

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
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={inputId} className="text-sm font-medium text-slate-800">
        {label}
        {required && (
          <span aria-hidden="true" className="text-red-700">
            {' '}
            *
          </span>
        )}
      </label>

      <div className="relative">
        {LeadingIcon && (
          <LeadingIcon
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-500"
          />
        )}
        <input
          id={inputId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={`w-full rounded-lg border bg-white pr-3 text-slate-900 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-1 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 ${sizes[size]} ${LeadingIcon ? 'pl-10' : 'pl-3'} ${error ? 'border-red-700 focus-visible:outline-red-700' : 'border-slate-500 focus-visible:outline-teal-700'}`}
          {...props}
        />
      </div>

      {message && (
        <p
          id={messageId}
          className={`flex items-start gap-1.5 text-sm ${error ? 'text-red-700' : 'text-slate-600'}`}
        >
          {error && (
            <IconAlertCircle
              size={16}
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />
          )}
          {message}
        </p>
      )}
    </div>
  )
}
