import type {
  Registration,
  RegistrationRepository,
} from '../../domain/registration/registration'
import { storedRegistrationsSchema } from './registrationSchemas'

const STORAGE_KEY = 'form-submissions'

export function createLocalStorageRegistrationRepository(
  storage: Storage,
): RegistrationRepository {
  return {
    findAll() {
      const storedValue = storage.getItem(STORAGE_KEY)

      if (!storedValue) {
        return []
      }

      try {
        const parsedValue: unknown = JSON.parse(storedValue)
        const result = storedRegistrationsSchema.safeParse(parsedValue)

        return result.success ? result.data : []
      } catch {
        return []
      }
    },
    saveAll(registrations: Registration[]) {
      storage.setItem(STORAGE_KEY, JSON.stringify(registrations))
    },
  }
}
