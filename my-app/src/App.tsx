import { type FormEvent, useState } from 'react'
import { z } from 'zod'
import './App.css'

const formSchema = z
  .object({
    firstName: z.string().trim().min(2, 'El nombre debe tener al menos 2 caracteres.'),
    lastName: z.string().trim().min(2, 'El apellido debe tener al menos 2 caracteres.'),
    email: z.string().trim().email('Ingresa un correo valido.'),
    phone: z.string().trim().min(8, 'Ingresa un telefono valido.'),
    birthDate: z.string().min(1, 'Selecciona tu fecha de nacimiento.'),
    document: z.string().trim().min(5, 'Ingresa un documento valido.'),
    country: z.enum(['Argentina', 'Chile', 'Colombia', 'Mexico'], {
      message: 'Selecciona un pais.',
    }),
    state: z.string().trim().min(2, 'Ingresa una provincia o estado.'),
    city: z.string().trim().min(2, 'Ingresa una ciudad.'),
    postalCode: z.string().trim().min(3, 'Ingresa un codigo postal valido.'),
    street: z.string().trim().min(5, 'Ingresa calle y numero.'),
    references: z.string().trim().max(160, 'Las referencias no pueden superar 160 caracteres.').optional(),
    plan: z.enum(['basic', 'pro', 'enterprise']),
    channels: z.array(z.enum(['email', 'sms', 'whatsapp'])).min(1, 'Selecciona al menos un canal.'),
    contactTime: z.string().min(1, 'Selecciona un horario de contacto.'),
    password: z.string().min(8, 'La contrasena debe tener al menos 8 caracteres.'),
    confirmPassword: z.string(),
    terms: z.literal(true, {
      message: 'Debes aceptar los terminos y condiciones.',
    }),
    newsletter: z.boolean(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Las contrasenas no coinciden.',
    path: ['confirmPassword'],
  })

type FormErrors = z.inferFlattenedErrors<typeof formSchema>['fieldErrors']

const getError = (errors: FormErrors, field: keyof FormErrors) => errors[field]?.[0]

function App() {
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const result = formSchema.safeParse({
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      birthDate: formData.get('birthDate'),
      document: formData.get('document'),
      country: formData.get('country'),
      state: formData.get('state'),
      city: formData.get('city'),
      postalCode: formData.get('postalCode'),
      street: formData.get('street'),
      references: formData.get('references') || undefined,
      plan: formData.get('plan'),
      channels: formData.getAll('channels'),
      contactTime: formData.get('contactTime'),
      password: formData.get('password'),
      confirmPassword: formData.get('confirmPassword'),
      terms: formData.get('terms') === 'on',
      newsletter: formData.get('newsletter') === 'on',
    })

    if (!result.success) {
      setSubmitted(false)
      setErrors(result.error.flatten().fieldErrors)
      return
    }

    setErrors({})
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <main className="app-shell">
      <header className="form-header">
        <p className="eyebrow">Demo</p>
        <h1>Formulario grande de prueba</h1>
        <p>
          Este formulario esta pensado para experimentar con skills de UI,
          validacion y refactors de componentes.
        </p>
      </header>

      <form className="mega-form" onSubmit={handleSubmit} noValidate>
        {submitted && (
          <p className="success-message" role="status">
            Formulario validado correctamente.
          </p>
        )}

        <section className="card">
          <h2>Datos personales</h2>
          <div className="grid two-cols">
            <label>
              Nombre
              <input name="firstName" type="text" placeholder="Ana" aria-invalid={Boolean(errors.firstName)} />
              {getError(errors, 'firstName') && <span className="field-error">{getError(errors, 'firstName')}</span>}
            </label>
            <label>
              Apellido
              <input name="lastName" type="text" placeholder="Gomez" aria-invalid={Boolean(errors.lastName)} />
              {getError(errors, 'lastName') && <span className="field-error">{getError(errors, 'lastName')}</span>}
            </label>
            <label>
              Correo
              <input name="email" type="email" placeholder="ana@email.com" aria-invalid={Boolean(errors.email)} />
              {getError(errors, 'email') && <span className="field-error">{getError(errors, 'email')}</span>}
            </label>
            <label>
              Telefono
              <input name="phone" type="tel" placeholder="+54 11 5555 5555" aria-invalid={Boolean(errors.phone)} />
              {getError(errors, 'phone') && <span className="field-error">{getError(errors, 'phone')}</span>}
            </label>
            <label>
              Fecha de nacimiento
              <input name="birthDate" type="date" aria-invalid={Boolean(errors.birthDate)} />
              {getError(errors, 'birthDate') && <span className="field-error">{getError(errors, 'birthDate')}</span>}
            </label>
            <label>
              Documento
              <input name="document" type="text" placeholder="DNI / Pasaporte" aria-invalid={Boolean(errors.document)} />
              {getError(errors, 'document') && <span className="field-error">{getError(errors, 'document')}</span>}
            </label>
          </div>
        </section>

        <section className="card">
          <h2>Direccion y ubicacion</h2>
          <div className="grid two-cols">
            <label>
              Pais
              <select name="country" defaultValue="" aria-invalid={Boolean(errors.country)}>
                <option value="" disabled>
                  Selecciona una opcion
                </option>
                <option>Argentina</option>
                <option>Chile</option>
                <option>Colombia</option>
                <option>Mexico</option>
              </select>
              {getError(errors, 'country') && <span className="field-error">{getError(errors, 'country')}</span>}
            </label>
            <label>
              Provincia / Estado
              <input name="state" type="text" placeholder="Buenos Aires" aria-invalid={Boolean(errors.state)} />
              {getError(errors, 'state') && <span className="field-error">{getError(errors, 'state')}</span>}
            </label>
            <label>
              Ciudad
              <input name="city" type="text" placeholder="CABA" aria-invalid={Boolean(errors.city)} />
              {getError(errors, 'city') && <span className="field-error">{getError(errors, 'city')}</span>}
            </label>
            <label>
              Codigo postal
              <input name="postalCode" type="text" placeholder="1414" aria-invalid={Boolean(errors.postalCode)} />
              {getError(errors, 'postalCode') && <span className="field-error">{getError(errors, 'postalCode')}</span>}
            </label>
          </div>
          <label>
            Calle y numero
            <input name="street" type="text" placeholder="Av. Siempre Viva 742" aria-invalid={Boolean(errors.street)} />
            {getError(errors, 'street') && <span className="field-error">{getError(errors, 'street')}</span>}
          </label>
          <label>
            Referencias
            <textarea
              name="references"
              rows={3}
              placeholder="Puerta negra, timbre azul, piso 2"
              aria-invalid={Boolean(errors.references)}
            ></textarea>
            {getError(errors, 'references') && <span className="field-error">{getError(errors, 'references')}</span>}
          </label>
        </section>

        <section className="card">
          <h2>Preferencias</h2>
          <div className="grid two-cols">
            <fieldset>
              <legend>Plan</legend>
              <label className="inline-option">
                <input type="radio" name="plan" value="basic" defaultChecked /> Basico
              </label>
              <label className="inline-option">
                <input type="radio" name="plan" value="pro" /> Pro
              </label>
              <label className="inline-option">
                <input type="radio" name="plan" value="enterprise" /> Empresa
              </label>
            </fieldset>

            <fieldset>
              <legend>Canales</legend>
              <label className="inline-option">
                <input type="checkbox" name="channels" value="email" defaultChecked /> Email
              </label>
              <label className="inline-option">
                <input type="checkbox" name="channels" value="sms" /> SMS
              </label>
              <label className="inline-option">
                <input type="checkbox" name="channels" value="whatsapp" /> WhatsApp
              </label>
              {getError(errors, 'channels') && <span className="field-error">{getError(errors, 'channels')}</span>}
            </fieldset>
          </div>
          <label>
            Horario de contacto
            <input name="contactTime" type="time" aria-invalid={Boolean(errors.contactTime)} />
            {getError(errors, 'contactTime') && <span className="field-error">{getError(errors, 'contactTime')}</span>}
          </label>
        </section>

        <section className="card">
          <h2>Seguridad</h2>
          <div className="grid two-cols">
            <label>
              Contrasena
              <input name="password" type="password" placeholder="********" aria-invalid={Boolean(errors.password)} />
              {getError(errors, 'password') && <span className="field-error">{getError(errors, 'password')}</span>}
            </label>
            <label>
              Repetir contrasena
              <input name="confirmPassword" type="password" placeholder="********" aria-invalid={Boolean(errors.confirmPassword)} />
              {getError(errors, 'confirmPassword') && <span className="field-error">{getError(errors, 'confirmPassword')}</span>}
            </label>
          </div>
          <label className="inline-option">
            <input name="terms" type="checkbox" aria-invalid={Boolean(errors.terms)} /> Acepto terminos y condiciones
          </label>
          {getError(errors, 'terms') && <span className="field-error">{getError(errors, 'terms')}</span>}
          <label className="inline-option">
            <input name="newsletter" type="checkbox" /> Quiero recibir novedades y ofertas
          </label>
        </section>

        <div className="form-actions">
          <button type="button" className="ghost-btn">
            Guardar borrador
          </button>
          <button type="submit" className="primary-btn">
            Enviar formulario
          </button>
        </div>
      </form>
    </main>
  )
}

export default App
