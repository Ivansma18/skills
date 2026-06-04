import { useState } from 'react'
import type { FormEvent } from 'react'
import { z } from 'zod'
import './App.css'

const STORAGE_KEY = 'form-submissions'

const submissionSchema = z.object({
  id: z.string(),
  createdAt: z.string(),
  nombre: z.string().trim().min(2, 'Ingresa al menos 2 caracteres.'),
  apellido: z.string().trim().min(2, 'Ingresa al menos 2 caracteres.'),
  correo: z.string().trim().email('Ingresa un correo valido.'),
  telefono: z.string().trim().min(7, 'Ingresa un telefono valido.'),
  documento: z.string().trim().min(5, 'Ingresa un documento valido.'),
  ciudad: z.string().trim().min(2, 'Ingresa una ciudad.'),
})

const formSchema = submissionSchema.omit({ id: true, createdAt: true })
const storedSubmissionsSchema = z.array(submissionSchema)

type FormValues = z.infer<typeof formSchema>
type Submission = z.infer<typeof submissionSchema>
type FieldErrors = Partial<Record<keyof FormValues, string>>
type ActiveTab = 'form' | 'table'

const initialValues: FormValues = {
  nombre: '',
  apellido: '',
  correo: '',
  telefono: '',
  documento: '',
  ciudad: '',
}

function readStoredSubmissions(): Submission[] {
  const storedValue = window.localStorage.getItem(STORAGE_KEY)

  if (!storedValue) {
    return []
  }

  try {
    const parsedValue: unknown = JSON.parse(storedValue)
    const result = storedSubmissionsSchema.safeParse(parsedValue)

    return result.success ? result.data : []
  } catch {
    return []
  }
}

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('form')
  const [values, setValues] = useState<FormValues>(initialValues)
  const [submissions, setSubmissions] = useState<Submission[]>(readStoredSubmissions)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [storageError, setStorageError] = useState('')

  function updateValue(field: keyof FormValues, value: string) {
    setValues((currentValues) => ({ ...currentValues, [field]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [field]: undefined }))
    setStorageError('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const result = formSchema.safeParse(values)

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors

      setErrors({
        nombre: fieldErrors.nombre?.[0],
        apellido: fieldErrors.apellido?.[0],
        correo: fieldErrors.correo?.[0],
        telefono: fieldErrors.telefono?.[0],
        documento: fieldErrors.documento?.[0],
        ciudad: fieldErrors.ciudad?.[0],
      })
      return
    }

    const nextSubmission: Submission = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      ...result.data,
    }
    const nextSubmissions = [...submissions, nextSubmission]

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSubmissions))
      setSubmissions(nextSubmissions)
      setValues(initialValues)
      setErrors({})
      setActiveTab('table')
    } catch {
      setStorageError(
        'No pudimos guardar la informacion en este navegador. Revisa el espacio disponible o los permisos de almacenamiento.',
      )
    }
  }

  return (
    <main className="app-shell">
      <section className="hero-panel" aria-labelledby="page-title">
        <p className="eyebrow">Registro local</p>
        <h1 id="page-title">Formulario que deja rastro</h1>
        <p>
          Completa los datos, envia el formulario y revisa cada envio en la
          pestana de tabla. La informacion queda guardada en este navegador.
        </p>
      </section>

      <nav className="tabs" aria-label="Vistas del formulario">
        <button
          type="button"
          className={activeTab === 'form' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('form')}
          aria-current={activeTab === 'form' ? 'page' : undefined}
        >
          Formulario
        </button>
        <button
          type="button"
          className={activeTab === 'table' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('table')}
          aria-current={activeTab === 'table' ? 'page' : undefined}
        >
          Tabla ({submissions.length})
        </button>
      </nav>

      {activeTab === 'form' ? (
        <form className="form-card" onSubmit={handleSubmit} noValidate>
          <div className="section-heading">
            <p className="kicker">Datos personales</p>
            <h2>Informacion para registrar</h2>
          </div>

          <div className="form-grid">
            <TextField
              label="Nombre"
              name="nombre"
              value={values.nombre}
              error={errors.nombre}
              placeholder="Ana"
              onChange={updateValue}
            />
            <TextField
              label="Apellido"
              name="apellido"
              value={values.apellido}
              error={errors.apellido}
              placeholder="Gomez"
              onChange={updateValue}
            />
            <TextField
              label="Correo"
              name="correo"
              type="email"
              value={values.correo}
              error={errors.correo}
              placeholder="ana@email.com"
              onChange={updateValue}
            />
            <TextField
              label="Telefono"
              name="telefono"
              type="tel"
              value={values.telefono}
              error={errors.telefono}
              placeholder="+54 11 5555 5555"
              onChange={updateValue}
            />
            <TextField
              label="Documento"
              name="documento"
              value={values.documento}
              error={errors.documento}
              placeholder="DNI / Pasaporte"
              onChange={updateValue}
            />
            <TextField
              label="Ciudad"
              name="ciudad"
              value={values.ciudad}
              error={errors.ciudad}
              placeholder="CABA"
              onChange={updateValue}
            />
          </div>

          {storageError ? <p className="alert">{storageError}</p> : null}

          <div className="form-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setValues(initialValues)}
            >
              Limpiar
            </button>
            <button type="submit" className="primary-btn">
              Enviar y ver tabla
            </button>
          </div>
        </form>
      ) : (
        <section className="table-card" aria-labelledby="table-title">
          <div className="section-heading table-heading">
            <div>
              <p className="kicker">Envios guardados</p>
              <h2 id="table-title">Informacion recibida</h2>
            </div>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setActiveTab('form')}
            >
              Nuevo envio
            </button>
          </div>

          {submissions.length === 0 ? (
            <div className="empty-state">
              <p>Todavia no hay informacion para mostrar.</p>
              <button
                type="button"
                className="primary-btn"
                onClick={() => setActiveTab('form')}
              >
                Completar formulario
              </button>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Nombre</th>
                    <th>Apellido</th>
                    <th>Correo</th>
                    <th>Telefono</th>
                    <th>Documento</th>
                    <th>Ciudad</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((submission) => (
                    <tr key={submission.id}>
                      <td data-label="Fecha">
                        {new Intl.DateTimeFormat('es', {
                          dateStyle: 'short',
                          timeStyle: 'short',
                        }).format(new Date(submission.createdAt))}
                      </td>
                      <td data-label="Nombre">{submission.nombre}</td>
                      <td data-label="Apellido">{submission.apellido}</td>
                      <td data-label="Correo">{submission.correo}</td>
                      <td data-label="Telefono">{submission.telefono}</td>
                      <td data-label="Documento">{submission.documento}</td>
                      <td data-label="Ciudad">{submission.ciudad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </main>
  )
}

type TextFieldProps = {
  label: string
  name: keyof FormValues
  value: string
  error?: string
  placeholder: string
  type?: string
  onChange: (field: keyof FormValues, value: string) => void
}

function TextField({
  label,
  name,
  value,
  error,
  placeholder,
  type = 'text',
  onChange,
}: TextFieldProps) {
  const errorId = `${name}-error`

  return (
    <label className="field" htmlFor={name}>
      <span>
        {label} <strong aria-hidden="true">*</strong>
      </span>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(name, event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        autoComplete={name === 'correo' ? 'email' : 'off'}
      />
      {error ? (
        <span className="field-error" id={errorId}>
          {error}
        </span>
      ) : null}
    </label>
  )
}

export default App
