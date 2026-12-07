import { useState, useEffect } from 'react';
import { useParams, useLocation, Link, useNavigate } from 'react-router-dom';
import MensajeEstado from '../components/MensajeEstado.jsx';

export default function DetalleUsuario() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const usuarioIdActual = id || '1';
  const nombreDesdeEstado = location.state?.nombreUsuario || '';

  const [usuarios, setUsuarios] = useState([]);
  const [nombreUsuario, setNombreUsuario] = useState(nombreDesdeEstado);
  const [publicaciones, setPublicaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    fetch('https://jsonplaceholder.typicode.com/users', {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((lista) => setUsuarios(lista))
      .catch(() => {});

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const cargarDetalle = async () => {
      setCargando(true);
      setError('');

      try {
        const resPosts = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${encodeURIComponent(
            usuarioIdActual
          )}`,
          { signal: controller.signal }
        );

        if (!resPosts.ok) {
          throw new Error(
            'No se pudieron obtener las publicaciones de este usuario.'
          );
        }

        const datosPosts = await resPosts.json();
        setPublicaciones(datosPosts);

        if (nombreDesdeEstado) {
          setNombreUsuario(nombreDesdeEstado);
        } else {
          const resUser = await fetch(
            `https://jsonplaceholder.typicode.com/users/${encodeURIComponent(
              usuarioIdActual
            )}`,
            { signal: controller.signal }
          );
          if (resUser.ok) {
            const datosUser = await resUser.json();
            setNombreUsuario(datosUser?.name || '');
          } else {
            setNombreUsuario('');
          }
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Error al cargar el detalle del usuario.');
        }
      } finally {
        setCargando(false);
      }
    };

    cargarDetalle();
    return () => controller.abort();
  }, [usuarioIdActual, nombreDesdeEstado]);

  return (
    <section>
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body p-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <Link to="/usuarios" className="btn btn-outline-secondary btn-sm">
              ← Volver a Usuarios
            </Link>

            {usuarios.length > 0 && (
              <div style={{ minWidth: 240 }}>
                <select
                  aria-label="Cambiar usuario"
                  className="form-select form-select-sm"
                  value={usuarioIdActual}
                  onChange={(e) =>
                    navigate(`/usuarios/${e.target.value}/publicaciones`)
                  }
                >
                  {usuarios.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} (ID: {u.id})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <h1 className="h3 fw-bold mb-1">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                fill="#0d6efd"
                viewBox="0 0 16 16"
                aria-label="Ilustración de usuarios"
              >
                <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5.784 6A2.24 2.24 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.3 6.3 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" />
              </svg>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                fill="#198754"
                viewBox="0 0 16 16"
                aria-label="Ilustración de publicaciones"
              >
                <path d="M14.5 3a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2z" />
                <path d="M3 5.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3 8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 8m0 2.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5" />
              </svg>
            Detalle por Usuario: {nombreUsuario || `Usuario #${usuarioIdActual}`}
          </h1>
        </div>
      </div>

      {cargando && (
        <MensajeEstado
          tipo="info"
          texto="Cargando publicaciones del usuario..."
        />
      )}

      {error && <MensajeEstado tipo="error" texto={error} />}

      {!cargando && !error && publicaciones.length === 0 && (
        <MensajeEstado
          tipo="vacio"
          texto={`${
            nombreUsuario || `El usuario #${usuarioIdActual}`
          } no tiene publicaciones disponibles por el momento.`}
        />
      )}

      {!cargando && !error && publicaciones.length > 0 && (
        <div className="row row-cols-1 row-cols-md-2 g-3">
          {publicaciones.map((post) => (
            <div key={post.id} className="col">
              <article className="card h-100 shadow-sm border-0 card-hover">
                <div className="card-body p-4">
                  <span className="badge text-bg-primary mb-2">
                    Publicación #{post.id}
                  </span>
                  <h2 className="h6 fw-bold">{post.title}</h2>
                  <p className="small text-secondary mb-0">{post.body}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}