type TextInputProps = {
  id: string
  label: string
  name: string
  value: string
  error?: string
  placeholder: string
  type?: 'email' | 'tel' | 'text'
  required?: boolean
  autoComplete?: string
  onChange: (value: string) => void
}

export function TextInput({
  id,
  label,
  name,
  value,
  error,
  placeholder,
  type = 'text',
  required = false,
  autoComplete = 'off',
  onChange,
}: TextInputProps) {
  const errorId = `${id}-error`

  return (
    <label className="field" htmlFor={id}>
      <span>
        {label} {required ? <strong aria-hidden="true">*</strong> : null}
      </span>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        autoComplete={autoComplete}
        required={required}
      />
      {error ? (
        <span className="field-error" id={errorId}>
          {error}
        </span>
      ) : null}
    </label>
  )
}
