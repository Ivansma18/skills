import type { RegistrationDraft, RegistrationField } from './registration'

export type RegistrationFieldDefinition = {
  name: RegistrationField
  label: string
  placeholder: string
  type?: 'email' | 'tel' | 'text'
  autoComplete?: string
}

export const initialRegistrationDraft: RegistrationDraft = {
  nombre: '',
  apellido: '',
  correo: '',
  telefono: '',
  documento: '',
  ciudad: '',
}

export const registrationFields: RegistrationFieldDefinition[] = [
  { name: 'nombre', label: 'Nombre', placeholder: 'Ana', autoComplete: 'given-name' },
  { name: 'apellido', label: 'Apellido', placeholder: 'Gomez', autoComplete: 'family-name' },
  {
    name: 'correo',
    label: 'Correo',
    placeholder: 'ana@email.com',
    type: 'email',
    autoComplete: 'email',
  },
  {
    name: 'telefono',
    label: 'Telefono',
    placeholder: '+54 11 5555 5555',
    type: 'tel',
    autoComplete: 'tel',
  },
  { name: 'documento', label: 'Documento', placeholder: 'DNI / Pasaporte' },
  { name: 'ciudad', label: 'Ciudad', placeholder: 'CABA', autoComplete: 'address-level2' },
]
