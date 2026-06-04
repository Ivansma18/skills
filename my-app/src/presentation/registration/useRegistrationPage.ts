import { useState } from 'react'
import type {
  Registration,
  RegistrationDraft,
  RegistrationField,
  RegistrationFieldErrors,
} from '../../domain/registration/registration'
import { initialRegistrationDraft } from '../../domain/registration/registrationFields'
import type { CreateRegistrationResult } from '../../application/registration/createRegistration'

type ActiveTab = 'form' | 'table'

type UseRegistrationPageDependencies = {
  listRegistrations: () => Registration[]
  createRegistration: (draft: RegistrationDraft) => CreateRegistrationResult
}

export function useRegistrationPage({
  listRegistrations,
  createRegistration,
}: UseRegistrationPageDependencies) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('form')
  const [values, setValues] = useState<RegistrationDraft>(initialRegistrationDraft)
  const [registrations, setRegistrations] = useState<Registration[]>(listRegistrations)
  const [errors, setErrors] = useState<RegistrationFieldErrors>({})
  const [storageError, setStorageError] = useState('')

  function updateValue(field: RegistrationField, value: string) {
    setValues((currentValues) => ({ ...currentValues, [field]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [field]: undefined }))
    setStorageError('')
  }

  function clearForm() {
    setValues(initialRegistrationDraft)
    setErrors({})
    setStorageError('')
  }

  function submitForm() {
    try {
      const result = createRegistration(values)

      if (!result.success) {
        setErrors(result.errors)
        return
      }

      setRegistrations(result.registrations)
      setValues(initialRegistrationDraft)
      setErrors({})
      setActiveTab('table')
    } catch {
      setStorageError(
        'No pudimos guardar la informacion en este navegador. Revisa el espacio disponible o los permisos de almacenamiento.',
      )
    }
  }

  return {
    activeTab,
    values,
    registrations,
    errors,
    storageError,
    setActiveTab,
    updateValue,
    clearForm,
    submitForm,
  }
}
