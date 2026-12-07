import { Link } from 'react-router-dom';

export default function Inicio() {
  return (
    <section>
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body p-4 p-md-5">
          <h1 className="h2 fw-bold mb-2">Bienvenido a JSONPlaceholder Explorer WDFRT1</h1>
          <p className="text-muted mb-4">
            Proyecto desarrollado por Erick Trigueros para el Bootcamp de CursoDesarrollador 
            Web Front-End 1, este proyecto 
            explora los usuarios de la API pública, consulta sus publicaciones
            filtradas por usuario y crea, edita o elimina publicaciones con
            validación de formularios.
          </p>

          <div className="d-flex flex-wrap gap-2">
            <Link to="/usuarios" className="btn btn-primary fw-semibold">
              Ver Usuarios
            </Link>
            <Link to="/publicaciones" className="btn btn-outline-dark fw-semibold">
              Ver Publicaciones
            </Link>
            <Link to="/usuarios/1/publicaciones" className="btn btn-outline-dark fw-semibold">
              Ver Detalle por usuario
            </Link>
          </div>
        </div>
      </div>

      {/* Fila 1: Usuarios y Publicaciones */}
      <div className="row g-3 mb-3">
        {/* Tarjeta Usuarios */}
        <div className="col-md-6">
          <div className="card h-100 shadow-sm border-0 overflow-hidden card-hover">
            <div
              className="bg-primary bg-opacity-10 d-flex align-items-center justify-content-center border-bottom"
              style={{ height: 165 }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="84"
                height="84"
                fill="#0d6efd"
                viewBox="0 0 16 16"
                aria-label="Ilustración de usuarios"
              >
                <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5.784 6A2.24 2.24 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.3 6.3 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" />
              </svg>
            </div>
            <div className="card-body p-4">
              <h2 className="h5 fw-bold">Usuarios</h2>
              <p className="text-muted small mb-0">
                Consulta la lista de usuarios desde <code>GET /users</code> con
                su foto de perfil, nombre, correo y empresa, y accede a sus
                publicaciones.
              </p>
            </div>
          </div>
        </div>

        {/* Tarjeta Publicaciones */}
        <div className="col-md-6">
          <div className="card h-100 shadow-sm border-0 overflow-hidden card-hover">
            <div
              className="bg-success bg-opacity-10 d-flex align-items-center justify-content-center border-bottom"
              style={{ height: 165 }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="84"
                height="84"
                fill="#198754"
                viewBox="0 0 16 16"
                aria-label="Ilustración de publicaciones"
              >
                <path d="M14.5 3a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2z" />
                <path d="M3 5.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3 8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 8m0 2.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5" />
              </svg>
            </div>
            <div className="card-body p-4">
              <h2 className="h5 fw-bold">Publicaciones</h2>
              <p className="text-muted small mb-0">
                Visualiza las publicaciones de <code>GET /posts</code>, crea
                nuevas, edita existentes o elimínalas con mensajes claros de
                confirmación.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Fila 2: Tarjeta Detalle por usuarios centrada */}
      <div className="row justify-content-center">
        <div className="col-md-6 mx-auto">
          <div className="card h-100 shadow-sm border-0 overflow-hidden card-hover">
            <div
              className="bg-success bg-opacity-10 d-flex align-items-center justify-content-center gap-3 border-bottom"
              style={{ height: 165 }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="84"
                height="84"
                fill="#0d6efd"
                viewBox="0 0 16 16"
                aria-label="Ilustración de usuarios"
              >
                <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5.784 6A2.24 2.24 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.3 6.3 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" />
              </svg>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="84"
                height="84"
                fill="#198754"
                viewBox="0 0 16 16"
                aria-label="Ilustración de publicaciones"
              >
                <path d="M14.5 3a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2z" />
                <path d="M3 5.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3 8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 8m0 2.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5" />
              </svg>
            </div>
            <div className="card-body p-4">
              <h2 className="h5 fw-bold">Publicaciones por usuario</h2>
              <p className="text-muted small mb-0">
                Visualiza las publicaciones de <code>GET /posts?userId=1</code>, 
                por medio de una lista filtrada de los usuarios disponibles.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}