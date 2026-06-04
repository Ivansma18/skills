import { createRegistrationUseCase } from '../../application/registration/createRegistration'
import { listRegistrationsUseCase } from '../../application/registration/listRegistrations'
import { registrationFields } from '../../domain/registration/registrationFields'
import { createLocalStorageRegistrationRepository } from '../../infrastructure/registration/localStorageRegistrationRepository'
import { zodRegistrationValidator } from '../../infrastructure/registration/zodRegistrationValidator'
import { TabNavigation } from '../shared/TabNavigation'
import type { TabOption } from '../shared/TabNavigation'
import { RegistrationForm } from './RegistrationForm'
import { RegistrationTableView } from './RegistrationTableView'
import { useRegistrationPage } from './useRegistrationPage'

type RegistrationTab = 'form' | 'table'

const repository = createLocalStorageRegistrationRepository(window.localStorage)
const listRegistrations = listRegistrationsUseCase(repository)
const createRegistration = createRegistrationUseCase({
  repository,
  validator: zodRegistrationValidator,
  createId: () => crypto.randomUUID(),
  now: () => new Date(),
})

export function RegistrationPage() {
  const {
    activeTab,
    values,
    registrations,
    errors,
    storageError,
    setActiveTab,
    updateValue,
    clearForm,
    submitForm,
  } = useRegistrationPage({ listRegistrations, createRegistration })
  const tabs: TabOption<RegistrationTab>[] = [
    { id: 'form', label: 'Formulario' },
    { id: 'table', label: `Tabla (${registrations.length})` },
  ]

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

      <TabNavigation
        ariaLabel="Vistas del formulario"
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {activeTab === 'form' ? (
        <RegistrationForm
          fields={registrationFields}
          values={values}
          errors={errors}
          storageError={storageError}
          onValueChange={updateValue}
          onClear={clearForm}
          onSubmit={submitForm}
        />
      ) : (
        <RegistrationTableView
          registrations={registrations}
          onNewRegistration={() => setActiveTab('form')}
        />
      )}
    </main>
  )
}
