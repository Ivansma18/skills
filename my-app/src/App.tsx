import './App.css'

const sections = [
  { step: '01', title: 'Datos personales', note: 'Identidad' },
  { step: '02', title: 'Direccion y ubicacion', note: 'Residencia' },
  { step: '03', title: 'Preferencias', note: 'Contacto' },
  { step: '04', title: 'Seguridad', note: 'Acceso' },
]

function App() {
  return (
    <main className="app-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Onboarding studio</p>
          <h1>Formulario de alta para perfiles profesionales</h1>
          <p>
            Captura datos clave con una interfaz clara, elegante y preparada
            para escalar flujos de validacion, seguridad y preferencias.
          </p>
        </div>

        <aside className="hero-card" aria-label="Resumen del formulario">
          <span className="status-pill">Borrador activo</span>
          <strong>4 etapas</strong>
          <p>Datos, ubicacion, preferencias y seguridad en una sola revision.</p>
          <div className="progress-track" aria-hidden="true">
            <span />
          </div>
        </aside>
      </header>

      <nav className="section-rail" aria-label="Secciones del formulario">
        {sections.map((section) => (
          <a href={`#section-${section.step}`} key={section.step}>
            <span>{section.step}</span>
            <strong>{section.note}</strong>
          </a>
        ))}
      </nav>

      <form className="mega-form">
        <section className="card" id="section-01">
          <div className="card-heading">
            <span>{sections[0].step}</span>
            <div>
              <h2>{sections[0].title}</h2>
              <p>Informacion basica para crear el registro.</p>
            </div>
          </div>
          <div className="grid two-cols">
            <label>
              <span>Nombre</span>
              <input type="text" placeholder="Ana" />
            </label>
            <label>
              <span>Apellido</span>
              <input type="text" placeholder="Gomez" />
            </label>
            <label>
              <span>Correo</span>
              <input type="email" placeholder="ana@email.com" />
            </label>
            <label>
              <span>Telefono</span>
              <input type="tel" placeholder="+54 11 5555 5555" />
            </label>
            <label>
              <span>Fecha de nacimiento</span>
              <input type="date" />
            </label>
            <label>
              <span>Documento</span>
              <input type="text" placeholder="DNI / Pasaporte" />
            </label>
          </div>
        </section>

        <section className="card" id="section-02">
          <div className="card-heading">
            <span>{sections[1].step}</span>
            <div>
              <h2>{sections[1].title}</h2>
              <p>Datos necesarios para correspondencia y cobertura.</p>
            </div>
          </div>
          <div className="grid two-cols">
            <label>
              <span>Pais</span>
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
              <span>Provincia / Estado</span>
              <input type="text" placeholder="Buenos Aires" />
            </label>
            <label>
              <span>Ciudad</span>
              <input type="text" placeholder="CABA" />
            </label>
            <label>
              <span>Codigo postal</span>
              <input type="text" placeholder="1414" />
            </label>
          </div>
          <label>
            <span>Calle y numero</span>
            <input type="text" placeholder="Av. Siempre Viva 742" />
          </label>
          <label>
            <span>Referencias</span>
            <textarea
              rows={3}
              placeholder="Puerta negra, timbre azul, piso 2"
            ></textarea>
          </label>
        </section>

        <section className="card" id="section-03">
          <div className="card-heading">
            <span>{sections[2].step}</span>
            <div>
              <h2>{sections[2].title}</h2>
              <p>Define plan, canales y disponibilidad de contacto.</p>
            </div>
          </div>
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
            <span>Horario de contacto</span>
            <input type="time" />
          </label>
        </section>

        <section className="card" id="section-04">
          <div className="card-heading">
            <span>{sections[3].step}</span>
            <div>
              <h2>{sections[3].title}</h2>
              <p>Credenciales y consentimientos finales.</p>
            </div>
          </div>
          <div className="grid two-cols">
            <label>
              <span>Contrasena</span>
              <input type="password" placeholder="********" />
            </label>
            <label>
              <span>Repetir contrasena</span>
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
