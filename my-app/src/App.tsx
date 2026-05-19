import './App.css'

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
        <section className="card">
          <h2>Datos personales</h2>
          <div className="grid two-cols">
            <label>
              Nombre
              <input type="text" placeholder="Ana" />
            </label>
            <label>
              Apellido
              <input type="text" placeholder="Gomez" />
            </label>
            <label>
              Correo
              <input type="email" placeholder="ana@email.com" />
            </label>
            <label>
              Telefono
              <input type="tel" placeholder="+54 11 5555 5555" />
            </label>
            <label>
              Fecha de nacimiento
              <input type="date" />
            </label>
            <label>
              Documento
              <input type="text" placeholder="DNI / Pasaporte" />
            </label>
          </div>
        </section>

        <section className="card">
          <h2>Direccion y ubicacion</h2>
          <div className="grid two-cols">
            <label>
              Pais
              <select defaultValue="">
                <option value="" disabled>
                  Selecciona una opcion
                </option>
                <option>Argentina</option>
                <option>Chile</option>
                <option>Colombia</option>
                <option>Mexico</option>
              </select>
            </label>
            <label>
              Provincia / Estado
              <input type="text" placeholder="Buenos Aires" />
            </label>
            <label>
              Ciudad
              <input type="text" placeholder="CABA" />
            </label>
            <label>
              Codigo postal
              <input type="text" placeholder="1414" />
            </label>
          </div>
          <label>
            Calle y numero
            <input type="text" placeholder="Av. Siempre Viva 742" />
          </label>
          <label>
            Referencias
            <textarea
              rows={3}
              placeholder="Puerta negra, timbre azul, piso 2"
            ></textarea>
          </label>
        </section>

        <section className="card">
          <h2>Preferencias</h2>
          <div className="grid two-cols">
            <fieldset>
              <legend>Plan</legend>
              <label className="inline-option">
                <input type="radio" name="plan" defaultChecked /> Basico
              </label>
              <label className="inline-option">
                <input type="radio" name="plan" /> Pro
              </label>
              <label className="inline-option">
                <input type="radio" name="plan" /> Empresa
              </label>
            </fieldset>

            <fieldset>
              <legend>Canales</legend>
              <label className="inline-option">
                <input type="checkbox" defaultChecked /> Email
              </label>
              <label className="inline-option">
                <input type="checkbox" /> SMS
              </label>
              <label className="inline-option">
                <input type="checkbox" /> WhatsApp
              </label>
            </fieldset>
          </div>
          <label>
            Horario de contacto
            <input type="time" />
          </label>
        </section>

        <section className="card">
          <h2>Seguridad</h2>
          <div className="grid two-cols">
            <label>
              Contrasena
              <input type="password" placeholder="********" />
            </label>
            <label>
              Repetir contrasena
              <input type="password" placeholder="********" />
            </label>
          </div>
          <label className="inline-option">
            <input type="checkbox" /> Acepto terminos y condiciones
          </label>
          <label className="inline-option">
            <input type="checkbox" /> Quiero recibir novedades y ofertas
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
