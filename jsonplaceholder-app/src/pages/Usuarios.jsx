import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MensajeEstado from '../components/MensajeEstado.jsx';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const cargarUsuarios = async () => {
      setCargando(true);
      setError('');

      try {
        const respuesta = await fetch(
          'https://jsonplaceholder.typicode.com/users',
          { signal: controller.signal }
        );
        if (!respuesta.ok) {
          throw new Error(`Error al obtener usuarios (${respuesta.status})`);
        }
        const datos = await respuesta.json();
        setUsuarios(datos);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'No se pudieron cargar los usuarios.');
        }
      } finally {
        setCargando(false);
      }
    };

    cargarUsuarios();
    return () => controller.abort();
  }, []);

  return (
    <section>
<div className="card shadow-sm border-0 mb-4">
        <div className="card-body p-4 d-flex align-items-center gap-3">
          <div
            className="bg-primary bg-opacity-10 rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
            style={{ width: 52, height: 52 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              fill="#0d6efd"
              viewBox="0 0 16 16"
              aria-hidden="true"
            >
              <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5.784 6A2.24 2.24 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.3 6.3 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" />
            </svg>
          </div>
          <div>
            <h1 className="h3 fw-bold mb-1">Usuarios</h1>
          </div>
        </div>
      </div>

      {cargando && <MensajeEstado tipo="info" texto="Cargando usuarios..." />}
      {error && <MensajeEstado tipo="error" texto={error} />}

      {!cargando && !error && usuarios.length === 0 && (
        <MensajeEstado
          tipo="vacio"
          texto="No hay datos de usuarios disponibles en este momento."
        />
      )}

      {!cargando && !error && usuarios.length > 0 && (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
          {usuarios.map((usuario) => (
            <div key={usuario.id} className="col">
              <article className="card h-100 shadow-sm border-0 card-hover">
                <div className="card-body d-flex flex-column p-4">
                  {/* Ícono de foto de perfil + Nombre */}
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div
                      className="rounded-circle bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center flex-shrink-0 border border-primary-subtle"
                      style={{ width: 52, height: 52 }}
                      aria-hidden="true"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="28"
                        height="28"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                      >
                        <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
                        <path
                          fillRule="evenodd"
                          d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"
                        />
                      </svg>
                    </div>

                    <div>
                      <h2 className="h6 fw-bold mb-0">{usuario.name}</h2>
                      <span className="badge text-bg-light border text-muted mt-1">
                        @{usuario.username}
                      </span>
                    </div>
                  </div>

                  {/* Correo y Empresa */}
                  <p className="small mb-1">
                    <strong>Correo:</strong>{' '}
                    <span className="text-muted">{usuario.email}</span>
                  </p>
                  <p className="small mb-3">
                    <strong>Empresa:</strong>{' '}
                    <span className="text-muted">
                      {usuario.company?.name || 'Sin empresa'}
                    </span>
                  </p>

                  {/* Botón hacia Detalle por Usuario */}
                  <div className="mt-auto">
                    <Link
                      to={`/usuarios/${usuario.id}/publicaciones`}
                      state={{ nombreUsuario: usuario.name }}
                      className="btn btn-primary btn-sm w-100 fw-semibold"
                    >
                      Ver publicaciones
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}