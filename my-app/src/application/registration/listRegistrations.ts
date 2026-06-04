import type { RegistrationRepository } from '../../domain/registration/registration'

export function listRegistrationsUseCase(repository: RegistrationRepository) {
  return () => repository.findAll()
}
