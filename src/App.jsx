import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Clock3,
  Home,
  Landmark,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Store,
  UserRoundCheck,
} from 'lucide-react'

const benefits = [
  ['Transparente', 'Información clara desde el primer contacto, sin promesas confusas ni letra pequeña.', CheckCircle2],
  ['Personalizado', 'Valoración según el tipo de propiedad, uso, horarios y nivel de exposición.', UserRoundCheck],
  ['Acompañado', 'Seguimiento comercial directo para resolver dudas y avanzar con orden.', Clock3],
]

const cases = [
  ['Hogar habitual', Home],
  ['Negocio o local', Store],
  ['Segunda residencia', MapPin],
  ['Oficina o despacho', BriefcaseBusiness],
  ['Comunidad o finca', Building2],
  ['Consulta profesional', Landmark],
]

const trackRecord = [
  'Ventas consultivas',
  'Prospección en frío',
  'Negociación y cierre',
  'Gestión de cartera',
  'Liderazgo de equipos',
  'Comunicación corporativa',
]

const faqs = [
  ['¿Puedo solicitar asesoramiento sin compromiso?', 'Sí. Puedes pedir una primera valoración comercial para entender opciones, tiempos y siguiente paso recomendado.'],
  ['¿La solución se adapta a mi hogar o negocio?', 'La recomendación parte de tu caso concreto: tipo de inmueble, ubicación, actividad y necesidades reales de protección.'],
  ['¿Me contactará Abraham personalmente?', 'El objetivo de esta landing es facilitar un contacto directo y ordenado con Abraham Daniel Guzmán Merino.'],
  ['¿Puedo pedir información si soy empresa o autónomo?', 'Sí. También se pueden valorar consultas para negocios, oficinas, locales, fincas o actividad profesional.'],
]

function App() {
  const [formData, setFormData] = useState({
    tipoCliente: '',
    nombreCompleto: '',
    telefono: '',
    correo: '',
    direccion: '',
    tieneAlarma: '',
    comentarios: '',
  })
  const [formStatus, setFormStatus] = useState('idle')
  const [formMessage, setFormMessage] = useState('')

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  }

  const handleInputChange = (event) => {
    const { name, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedData = {
      tipoCliente: formData.tipoCliente.trim(),
      nombreCompleto: formData.nombreCompleto.trim(),
      telefono: formData.telefono.trim(),
      correo: formData.correo.trim(),
      direccion: formData.direccion.trim(),
      tieneAlarma: formData.tieneAlarma.trim(),
      comentarios: formData.comentarios.trim(),
    }

    if (!trimmedData.tipoCliente || !trimmedData.nombreCompleto || !trimmedData.telefono || !trimmedData.correo || !trimmedData.tieneAlarma) {
      setFormStatus('error')
      setFormMessage('Completa todos los campos obligatorios.')
      return
    }

    setFormStatus('sending')
    setFormMessage('Enviando...')

    try {
      const response = await fetch(import.meta.env.VITE_N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fecha: new Date().toISOString(),
          tipoCliente: trimmedData.tipoCliente,
          nombreCompleto: trimmedData.nombreCompleto,
          telefono: trimmedData.telefono,
          correo: trimmedData.correo,
          direccion: trimmedData.direccion,
          tieneAlarma: trimmedData.tieneAlarma,
          comentarios: trimmedData.comentarios,
          fuente: 'Landing Abraham',
          estado: 'Nuevo contacto',
          proximaAccion: 'Contactar',
        }),
      })

      if (!response.ok) {
        throw new Error('Webhook request failed')
      }

      setFormData({
        tipoCliente: '',
        nombreCompleto: '',
        telefono: '',
        correo: '',
        direccion: '',
        tieneAlarma: '',
        comentarios: '',
      })
      setFormStatus('success')
      setFormMessage('Solicitud enviada correctamente. Abraham contactará contigo pronto.')
    } catch {
      setFormStatus('error')
      setFormMessage('No se pudo enviar la solicitud. Inténtalo de nuevo.')
    }
  }

  return (
    <main className="site-shell">
      <header className="header">
        <div className="container header-inner">
          <div>
            <p className="brand">Abraham Guzmán</p>
            <p className="eyebrow">Distribuidor autorizado · Seguridad</p>
          </div>
          <a className="call-button" href="tel:+34634399231">
            <Phone size={17} />
            Llamar
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-glow" />
        <div className="container hero-grid">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.55, ease: 'easeOut' }} className="hero-copy">
            <div className="hero-logo-mark" aria-label="Verisure">
              <ShieldCheck size={38} />
              <span>verisure</span>
            </div>
            <div className="pill">
              <ShieldCheck size={17} />
              Asesoramiento comercial directo en seguridad
            </div>
            <h1>Protege lo que importa con asesoramiento directo y profesional.</h1>
            <p className="hero-text">Abraham Daniel Guzmán Merino te ayuda a valorar la solución de seguridad adecuada para tu hogar, negocio o propiedad, con trato cercano y seguimiento comercial claro.</p>
            <div className="hero-actions">
              <a className="primary-button" href="https://wa.me/34634399231?text=Hola%20Abraham%2C%20vengo%20desde%20tu%20landing%20y%20quiero%20informaci%C3%B3n%20sobre%20asesoramiento%20en%20seguridad." target="_blank" rel="noreferrer">
                <MessageCircle size={20} />
                Hablar por WhatsApp
              </a>
              <a className="secondary-button" href="#beneficios">
                Ver ventajas
                <ArrowRight size={20} />
              </a>
            </div>
          </motion.div>

          <motion.form initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }} className="lead-form" onSubmit={handleSubmit}>
            <div className="form-head">
              <p className="eyebrow">Contacto rápido</p>
              <h2>Quiero que me llamen</h2>
              <p>Deja tus datos y recibe una valoración comercial inicial.</p>
            </div>
            <label>
              Tipo de cliente
              <select name="tipoCliente" value={formData.tipoCliente} onChange={handleInputChange} required>
                <option value="" disabled>Selecciona una opción</option>
                <option>Domicilio</option>
                <option>Negocio</option>
              </select>
            </label>
            <label>
              Nombre completo
              <input type="text" name="nombreCompleto" placeholder="Tu nombre completo" value={formData.nombreCompleto} onChange={handleInputChange} required />
            </label>
            <label>
              Teléfono
              <input type="tel" name="telefono" placeholder="Tu teléfono" value={formData.telefono} onChange={handleInputChange} required />
            </label>
            <label>
              Correo
              <input type="email" name="correo" placeholder="tu@email.com" value={formData.correo} onChange={handleInputChange} required />
            </label>
            <label>
              Dirección opcional
              <input type="text" name="direccion" placeholder="Dirección o zona aproximada" value={formData.direccion} onChange={handleInputChange} />
            </label>
            <label>
              ¿Tiene alarma?
              <select name="tieneAlarma" value={formData.tieneAlarma} onChange={handleInputChange} required>
                <option value="" disabled>Selecciona una opción</option>
                <option>Sí</option>
                <option>No</option>
                <option>No lo sé</option>
              </select>
            </label>
            <label>
              Comentarios opcional
              <textarea name="comentarios" placeholder="Cuéntanos brevemente qué necesitas" value={formData.comentarios} onChange={handleInputChange} rows="3" />
            </label>
            <button className="submit-button" type="submit" disabled={formStatus === 'sending'}>
              {formStatus === 'sending' ? 'Enviando...' : 'Quiero que me llamen'}
              {formStatus !== 'sending' && <ArrowRight size={20} />}
            </button>
            {formMessage && <p className={`form-message ${formStatus}`}>{formMessage}</p>}
          </motion.form>
        </div>
      </section>

      <section id="beneficios" className="section container">
        <div className="section-head">
          <p className="eyebrow red">Beneficios</p>
          <h2>Un proceso comercial claro, cercano y orientado a decidir mejor.</h2>
        </div>
        <div className="benefit-grid">
          {benefits.map(([title, text, Icon], index) => (
            <motion.article key={title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={fadeUp} transition={{ duration: 0.45, delay: index * 0.08 }} className="card">
              <div className="icon-box"><Icon size={25} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="dark-section">
        <div className="container">
          <div className="split-head">
            <div>
              <p className="eyebrow red-soft">Casos habituales</p>
              <h2>Soluciones para distintos puntos de riesgo.</h2>
            </div>
            <p>Cada consulta se ordena para entender qué quieres proteger y qué nivel de acompañamiento necesitas.</p>
          </div>
          <div className="case-grid">
            {cases.map(([title, Icon]) => (
              <article key={title} className="case-card">
                <Icon size={28} />
                <h3>{title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container track-grid">
        <div>
          <p className="eyebrow red">Trayectoria</p>
          <h2>Experiencia comercial aplicada a seguridad.</h2>
          <p className="section-text">Una marca personal orientada a escuchar, valorar, explicar y acompañar oportunidades comerciales con método.</p>
        </div>
        <div className="track-list">
          {trackRecord.map((item) => (
            <div key={item} className="track-item">
              <span><CheckCircle2 size={20} /></span>
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="faq-section">
        <div className="container faq-wrap">
          <p className="eyebrow red center">Preguntas frecuentes</p>
          <h2>Resuelve dudas antes de dar el paso.</h2>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question} className="faq-item">
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} transition={{ duration: 0.5 }} className="profile-image-card">
          <img src="/abraham-profile-verisure.jpeg" alt="Abraham Guzmán perfil profesional" />
        </motion.div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <p className="footer-title">Sistema digital desarrollado por CaosOff IA</p>
            <p>Marca personal, captación comercial y CRM para profesionales y negocios.</p>
          </div>
          <a className="footer-logo-link" href="https://caosoff-ia.vercel.app" target="_blank" rel="noreferrer" aria-label="Conocer CaosOff IA">
            <img src="/caosoff-logo.png" alt="CaosOff IA" />
          </a>
        </div>
      </footer>
    </main>
  )
}

export default App
