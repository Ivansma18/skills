import type {
  RegistrationDraft,
  RegistrationFieldErrors,
  RegistrationValidator,
} from '../../domain/registration/registration'
import { registrationDraftSchema } from './registrationSchemas'

export const zodRegistrationValidator: RegistrationValidator = {
  validateDraft(draft: RegistrationDraft) {
    const result = registrationDraftSchema.safeParse(draft)

    if (result.success) {
      return { success: true, data: result.data }
    }

    const fieldErrors = result.error.flatten().fieldErrors
    const errors: RegistrationFieldErrors = {
      nombre: fieldErrors.nombre?.[0],
      apellido: fieldErrors.apellido?.[0],
      correo: fieldErrors.correo?.[0],
      telefono: fieldErrors.telefono?.[0],
      documento: fieldErrors.documento?.[0],
      ciudad: fieldErrors.ciudad?.[0],
    }

    return { success: false, errors }
  },
}
