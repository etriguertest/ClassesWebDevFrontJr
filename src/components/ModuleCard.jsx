import { Link } from 'react-router'

const ModuleCard = ({ title, description, to, active = false }) => {
  return (
    <article className={`panel module-card ${active ? 'active' : ''}`}>
      <h3>{title}</h3>
      <p>{description}</p>
      <Link to={to} className={`btn ${active ? 'btn-primary' : 'btn-outline-secondary'}`}>
        {active ? `Ir a ${title}` : 'Ver módulo'}
      </Link>
    </article>
  )
}

export default ModuleCard