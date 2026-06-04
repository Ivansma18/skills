import type { Registration } from '../../domain/registration/registration'
import { Button } from '../shared/Button'
import { DataTable } from '../shared/DataTable'
import type { DataTableColumn } from '../shared/DataTable'
import { EmptyState } from '../shared/EmptyState'
import { SectionHeading } from '../shared/SectionHeading'

type RegistrationTableViewProps = {
  registrations: Registration[]
  onNewRegistration: () => void
}

const dateFormatter = new Intl.DateTimeFormat('es', {
  dateStyle: 'short',
  timeStyle: 'short',
})

const registrationColumns: DataTableColumn<Registration>[] = [
  {
    header: 'Fecha',
    cell: (registration) => dateFormatter.format(new Date(registration.createdAt)),
  },
  { header: 'Nombre', cell: (registration) => registration.nombre },
  { header: 'Apellido', cell: (registration) => registration.apellido },
  { header: 'Correo', cell: (registration) => registration.correo },
  { header: 'Telefono', cell: (registration) => registration.telefono },
  { header: 'Documento', cell: (registration) => registration.documento },
  { header: 'Ciudad', cell: (registration) => registration.ciudad },
]

export function RegistrationTableView({
  registrations,
  onNewRegistration,
}: RegistrationTableViewProps) {
  return (
    <section className="table-card" aria-labelledby="table-title">
      <SectionHeading
        kicker="Envios guardados"
        title="Informacion recibida"
        titleId="table-title"
        className="table-heading"
        action={
          <Button type="button" variant="secondary" onClick={onNewRegistration}>
            Nuevo envio
          </Button>
        }
      />

      {registrations.length === 0 ? (
        <EmptyState
          message="Todavia no hay informacion para mostrar."
          action={
            <Button type="button" onClick={onNewRegistration}>
              Completar formulario
            </Button>
          }
        />
      ) : (
        <DataTable
          rows={registrations}
          columns={registrationColumns}
          getRowKey={(registration) => registration.id}
        />
      )}
    </section>
  )
}
