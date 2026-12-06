import ModuleCard from './ModuleCard'

const Home = () => {
  return (
    <>
      <header className="mb-4">
        <h2 className="h4">Panel Principal del Sistema</h2>
        <p className="text-muted">
          Selecciona un módulo para administrar los recursos de la organización.
        </p>
      </header>

      <div className="module-grid">
        <ModuleCard
          title="Tareas"
          description="Gestiona el listado de actividades, porcentaje de avance y estado de cumplimiento."
          to="/tasks"
          active
        />
        {/* Módulos futuros: muestran cómo escalaría la SPA */}
        <ModuleCard
          title="Personas"
          description="Catálogo de colaboradores disponibles para asignar a proyectos."
          to="/people"
        />
        <ModuleCard
          title="Asignaciones"
          description="Vincula personas responsables con cada tarea activa."
          to="/assignments"
        />
      </div>
    </>
  )
}

export default Home