import { z } from 'zod'

export const registrationSchema = z.object({
  id: z.string(),
  createdAt: z.string(),
  nombre: z.string().trim().min(2, 'Ingresa al menos 2 caracteres.'),
  apellido: z.string().trim().min(2, 'Ingresa al menos 2 caracteres.'),
  correo: z.string().trim().email('Ingresa un correo valido.'),
  telefono: z.string().trim().min(7, 'Ingresa un telefono valido.'),
  documento: z.string().trim().min(5, 'Ingresa un documento valido.'),
  ciudad: z.string().trim().min(2, 'Ingresa una ciudad.'),
})

export const registrationDraftSchema = registrationSchema.omit({
  id: true,
  createdAt: true,
})

export const storedRegistrationsSchema = z.array(registrationSchema)
