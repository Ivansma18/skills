export type RegistrationDraft = {
  nombre: string
  apellido: string
  correo: string
  telefono: string
  documento: string
  ciudad: string
}

export type Registration = RegistrationDraft & {
  id: string
  createdAt: string
}

export type RegistrationField = keyof RegistrationDraft

export type RegistrationFieldErrors = Partial<Record<RegistrationField, string>>

export type RegistrationValidationResult =
  | { success: true; data: RegistrationDraft }
  | { success: false; errors: RegistrationFieldErrors }

export type RegistrationValidator = {
  validateDraft: (draft: RegistrationDraft) => RegistrationValidationResult
}

export type RegistrationRepository = {
  findAll: () => Registration[]
  saveAll: (registrations: Registration[]) => void
}
