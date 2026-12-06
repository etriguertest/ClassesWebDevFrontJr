import { Link } from 'react-router'

const ComingSoon = ({ title }) => {
  return (
    <section className="panel text-center">
      <h2>Módulo de {title}</h2>
      <p className="text-muted">
        Esta vista demuestra cómo escalaría nuestra SPA al conectar nuevos endpoints de la API.
      </p>
      <Link to="/" className="btn btn-outline-primary btn-sm">
        Volver al Inicio
      </Link>
    </section>
  )
}

export default ComingSoon