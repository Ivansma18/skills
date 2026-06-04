import type {
  Registration,
  RegistrationDraft,
  RegistrationRepository,
  RegistrationValidationResult,
  RegistrationValidator,
} from '../../domain/registration/registration'

type CreateRegistrationDependencies = {
  repository: RegistrationRepository
  validator: RegistrationValidator
  createId: () => string
  now: () => Date
}

export type CreateRegistrationResult =
  | { success: true; registration: Registration; registrations: Registration[] }
  | Extract<RegistrationValidationResult, { success: false }>

export function createRegistrationUseCase({
  repository,
  validator,
  createId,
  now,
}: CreateRegistrationDependencies) {
  return (draft: RegistrationDraft): CreateRegistrationResult => {
    const validationResult = validator.validateDraft(draft)

    if (!validationResult.success) {
      return validationResult
    }

    const registration: Registration = {
      id: createId(),
      createdAt: now().toISOString(),
      ...validationResult.data,
    }
    const registrations = [...repository.findAll(), registration]

    repository.saveAll(registrations)

    return { success: true, registration, registrations }
  }
}
