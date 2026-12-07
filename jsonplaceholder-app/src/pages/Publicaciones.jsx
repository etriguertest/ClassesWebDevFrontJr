import { useState, useEffect } from 'react';
import FormularioPublicacion from '../components/FormularioPublicacion.jsx';
import MensajeEstado from '../components/MensajeEstado.jsx';

const API_POSTS = 'https://jsonplaceholder.typicode.com/posts';
const API_USERS = 'https://jsonplaceholder.typicode.com/users';

export default function Publicaciones() {
  const [publicaciones, setPublicaciones] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [publicacionEditando, setPublicacionEditando] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const cargarDatos = async () => {
      setCargando(true);
      setError('');

      try {
        const [resPosts, resUsers] = await Promise.all([
          fetch(API_POSTS, { signal: controller.signal }),
          fetch(API_USERS, { signal: controller.signal }),
        ]);

        if (!resPosts.ok || !resUsers.ok) {
          throw new Error('No se pudieron cargar las publicaciones desde la API.');
        }

        const [datosPosts, datosUsers] = await Promise.all([
          resPosts.json(),
          resUsers.json(),
        ]);

        setPublicaciones(datosPosts);
        setUsuarios(datosUsers);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Ocurrió un error al consultar la API.');
        }
      } finally {
        setCargando(false);
      }
    };

    cargarDatos();
    return () => controller.abort();
  }, []);

  const obtenerNombreAutor = (userId) => {
    const encontrado = usuarios.find((u) => u.id === Number(userId));
    return encontrado ? encontrado.name : `Usuario #${userId}`;
  };

  const manejarGuardarPublicacion = async (datosForm) => {
    setError('');

    if (publicacionEditando) {
      try {
        if (publicacionEditando.id <= 100) {
          const res = await fetch(`${API_POSTS}/${publicacionEditando.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json; charset=UTF-8' },
            body: JSON.stringify({
              id: publicacionEditando.id,
              ...datosForm,
            }),
          });
          if (!res.ok) {
            throw new Error('No se pudo editar la publicación en el servidor.');
          }
        }

        setPublicaciones((prev) =>
          prev.map((post) =>
            post.id === publicacionEditando.id ? { ...post, ...datosForm } : post
          )
        );
        setPublicacionEditando(null);
        setMensaje({
          tipo: 'exito',
          texto: `La publicación #${publicacionEditando.id} se editó correctamente.`,
        });
      } catch (err) {
        setMensaje({ tipo: 'error', texto: err.message });
      }
    } else {
      try {
        const res = await fetch(API_POSTS, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=UTF-8' },
          body: JSON.stringify(datosForm),
        });
        if (!res.ok) {
          throw new Error('No se pudo crear la publicación en el servidor.');
        }

        const creada = await res.json();
        const idUnico =
          creada.id && !publicaciones.some((item) => item.id === creada.id)
            ? creada.id
            : Date.now();

        setPublicaciones((prev) => [{ ...datosForm, id: idUnico }, ...prev]);
        setMensaje({
          tipo: 'exito',
          texto: 'Publicación creada correctamente.',
        });
      } catch (err) {
        setMensaje({ tipo: 'error', texto: err.message });
      }
    }
  };

  const manejarEliminarPublicacion = async (id) => {
    setError('');
    try {
      if (id <= 100) {
        const res = await fetch(`${API_POSTS}/${id}`, { method: 'DELETE' });
        if (!res.ok) {
          throw new Error('No se pudo eliminar la publicación en el servidor.');
        }
      }

      setPublicaciones((prev) => prev.filter((post) => post.id !== id));
      if (publicacionEditando?.id === id) {
        setPublicacionEditando(null);
      }
      setMensaje({
        tipo: 'exito',
        texto: `La publicación #${id} fue eliminada correctamente.`,
      });
    } catch (err) {
      setMensaje({ tipo: 'error', texto: err.message });
    }
  };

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
          <div>
            <h1 className="h3 fw-bold mb-1">Publicaciones</h1>
          </div>
        </div>
      </div>

      {mensaje && <MensajeEstado tipo={mensaje.tipo} texto={mensaje.texto} />}

      <FormularioPublicacion
        publicacionEditando={publicacionEditando}
        onGuardar={manejarGuardarPublicacion}
        onCancelarEdicion={() => setPublicacionEditando(null)}
        usuarios={usuarios}
      />

      {cargando && <MensajeEstado tipo="info" texto="Cargando publicaciones..." />}
      {error && <MensajeEstado tipo="error" texto={error} />}

      {!cargando && !error && publicaciones.length === 0 && (
        <MensajeEstado
          tipo="vacio"
          texto="No hay publicaciones disponibles en este momento."
        />
      )}

      {!cargando && !error && publicaciones.length > 0 && (
        <div className="row row-cols-1 row-cols-md-2 g-3">
          {publicaciones.map((post) => (
            <div key={post.id} className="col">
              <article className="card h-100 shadow-sm border-0 card-hover">
                <div className="card-body d-flex flex-column p-4">
                  <div className="text-muted small mb-1">
                    <span className="badge text-bg-secondary me-2">#{post.id}</span>
                    Autor: <strong>{obtenerNombreAutor(post.userId)}</strong>
                  </div>
                  <h2 className="h6 fw-bold mt-1">{post.title}</h2>
                  <p className="small text-secondary mb-3">{post.body}</p>

                  <div className="d-flex gap-2 mt-auto">
                    <button
                      type="button"
                      className="btn btn-warning btn-sm fw-semibold d-inline-flex align-items-center gap-1"
                      onClick={() => {
                        setPublicacionEditando(post);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      <i className="bi bi-pencil-square" aria-hidden="true"></i>
                      <span>Editar</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm fw-semibold d-inline-flex align-items-center gap-1"
                      onClick={() => manejarEliminarPublicacion(post.id)}
                    >
                      <i className="bi bi-trash3-fill" aria-hidden="true"></i>
                      <span>Eliminar</span>
                    </button>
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