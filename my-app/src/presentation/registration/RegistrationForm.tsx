import type { FormEvent } from 'react'
import type {
  RegistrationDraft,
  RegistrationField,
  RegistrationFieldErrors,
} from '../../domain/registration/registration'
import type { RegistrationFieldDefinition } from '../../domain/registration/registrationFields'
import { Button } from '../shared/Button'
import { SectionHeading } from '../shared/SectionHeading'
import { TextInput } from '../shared/TextInput'

type RegistrationFormProps = {
  fields: RegistrationFieldDefinition[]
  values: RegistrationDraft
  errors: RegistrationFieldErrors
  storageError: string
  onValueChange: (field: RegistrationField, value: string) => void
  onClear: () => void
  onSubmit: () => void
}

export function RegistrationForm({
  fields,
  values,
  errors,
  storageError,
  onValueChange,
  onClear,
  onSubmit,
}: RegistrationFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <SectionHeading kicker="Datos personales" title="Informacion para registrar" />

      <div className="form-grid">
        {fields.map((field) => (
          <TextInput
            key={field.name}
            id={field.name}
            label={field.label}
            name={field.name}
            value={values[field.name]}
            error={errors[field.name]}
            placeholder={field.placeholder}
            type={field.type}
            autoComplete={field.autoComplete}
            required
            onChange={(value) => onValueChange(field.name, value)}
          />
        ))}
      </div>

      {storageError ? <p className="alert">{storageError}</p> : null}

      <div className="form-actions">
        <Button type="button" variant="secondary" onClick={onClear}>
          Limpiar
        </Button>
        <Button type="submit">Enviar y ver tabla</Button>
      </div>
    </form>
  )
}
