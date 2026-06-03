import './App.css'
import {
  CheckboxGroup,
  DraftButton,
  FormActions,
  FormSection,
  RadioGroup,
  SelectField,
  SubmitButton,
  TextareaField,
  TextField,
  TwoColumnGrid,
} from './components/Form'

function App() {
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

      <form className="mega-form">
        <FormSection title="Datos personales">
          <TwoColumnGrid>
            <TextField label="Nombre" name="firstName" type="text" placeholder="Ana" />
            <TextField label="Apellido" name="lastName" type="text" placeholder="Gomez" />
            <TextField label="Correo" name="email" type="email" placeholder="ana@email.com" />
            <TextField label="Telefono" name="phone" type="tel" placeholder="+54 11 5555 5555" />
            <TextField label="Fecha de nacimiento" name="birthDate" type="date" />
            <TextField label="Documento" name="document" type="text" placeholder="DNI / Pasaporte" />
          </TwoColumnGrid>
        </FormSection>

        <FormSection title="Direccion y ubicacion">
          <TwoColumnGrid>
            <SelectField
              label="Pais"
              name="country"
              placeholder="Selecciona una opcion"
              options={['Argentina', 'Chile', 'Colombia', 'Mexico']}
            />
            <TextField label="Provincia / Estado" name="state" type="text" placeholder="Buenos Aires" />
            <TextField label="Ciudad" name="city" type="text" placeholder="CABA" />
            <TextField label="Codigo postal" name="postalCode" type="text" placeholder="1414" />
          </TwoColumnGrid>
          <TextField label="Calle y numero" name="street" type="text" placeholder="Av. Siempre Viva 742" />
          <TextareaField
            label="Referencias"
            name="references"
            rows={3}
            placeholder="Puerta negra, timbre azul, piso 2"
          />
        </FormSection>

        <FormSection title="Preferencias">
          <TwoColumnGrid>
            <RadioGroup
              legend="Plan"
              name="plan"
              choices={[
                { label: 'Basico', value: 'basic' },
                { label: 'Pro', value: 'pro' },
                { label: 'Empresa', value: 'enterprise' },
              ]}
            />
            <CheckboxGroup
              legend="Canales"
              name="channels"
              choices={[
                { label: 'Email', value: 'email' },
                { label: 'SMS', value: 'sms' },
                { label: 'WhatsApp', value: 'whatsapp' },
              ]}
            />
          </TwoColumnGrid>
          <TextField label="Horario de contacto" name="contactTime" type="time" />
        </FormSection>

        <FormSection title="Seguridad">
          <TwoColumnGrid>
            <TextField label="Contrasena" name="password" type="password" placeholder="********" />
            <TextField label="Repetir contrasena" name="passwordConfirmation" type="password" placeholder="********" />
          </TwoColumnGrid>
          <CheckboxGroup
            legend="Confirmaciones"
            name="confirmations"
            choices={[
              { label: 'Acepto terminos y condiciones', value: 'terms' },
              { label: 'Quiero recibir novedades y ofertas', value: 'newsletter' },
            ]}
          />
        </FormSection>

        <FormActions>
          <DraftButton>Guardar borrador</DraftButton>
          <SubmitButton>Enviar formulario</SubmitButton>
        </FormActions>
      </form>
    </main>
  )
}

export default App
