import { useState, useEffect } from 'react';

export default function FormularioPublicacion({
  publicacionEditando,
  onGuardar,
  onCancelarEdicion,
  usuarios = [],
}) {
  const [titulo, setTitulo] = useState('');
  const [cuerpo, setCuerpo] = useState('');
  const [userId, setUserId] = useState(1);
  const [errorValidacion, setErrorValidacion] = useState('');

  useEffect(() => {
    if (publicacionEditando) {
      setTitulo(publicacionEditando.title || '');
      setCuerpo(publicacionEditando.body || '');
      setUserId(publicacionEditando.userId || 1);
      setErrorValidacion('');
    } else {
      setTitulo('');
      setCuerpo('');
      setUserId(1);
      setErrorValidacion('');
    }
  }, [publicacionEditando]);

  const manejarSubmit = (e) => {
    e.preventDefault();

    const tituloLimpio = titulo.trim();
    const cuerpoLimpio = cuerpo.trim();

    if (!tituloLimpio || !cuerpoLimpio) {
      setErrorValidacion(
        'Por favor completa el título y el contenido. No se permiten campos vacíos.'
      );
      return;
    }

    setErrorValidacion('');
    onGuardar({
      title: tituloLimpio,
      body: cuerpoLimpio,
      userId: Number(userId) || 1,
    });

    if (!publicacionEditando) {
      setTitulo('');
      setCuerpo('');
    }
  };

  return (
    <form className="card shadow-sm border-0 mb-4" onSubmit={manejarSubmit} noValidate>
      <div className="card-body p-4">
        <h2 className="h5 fw-bold mb-3 d-flex align-items-center gap-2">
          {publicacionEditando ? (
            <>
              <i className="bi bi-pencil-square text-warning" aria-hidden="true"></i>
              <span>Editar publicación #{publicacionEditando.id}</span>
            </>
          ) : (
            <>
              <i className="bi bi-plus-circle-fill text-primary" aria-hidden="true"></i>
              <span>Crear nueva publicación</span>
            </>
          )}
        </h2>

        {usuarios.length > 0 && !publicacionEditando && (
          <div className="mb-3">
            <label htmlFor="select-usuario" className="form-label fw-semibold small">
              Autor (Usuario)
            </label>
            <select
              id="select-usuario"
              className="form-select"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
            >
              {usuarios.map((usuario) => (
                <option key={usuario.id} value={usuario.id}>
                  {usuario.name} (ID: {usuario.id})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="mb-3">
          <label htmlFor="input-titulo" className="form-label fw-semibold small">
            Título
          </label>
          <input
            id="input-titulo"
            type="text"
            className="form-control"
            placeholder="Escribe el título de la publicación..."
            value={titulo}
            onChange={(e) => {
              setTitulo(e.target.value);
              if (errorValidacion) setErrorValidacion('');
            }}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="textarea-cuerpo" className="form-label fw-semibold small">
            Contenido
          </label>
          <textarea
            id="textarea-cuerpo"
            rows="3"
            className="form-control"
            placeholder="Escribe el contenido de la publicación..."
            value={cuerpo}
            onChange={(e) => {
              setCuerpo(e.target.value);
              if (errorValidacion) setErrorValidacion('');
            }}
          />
        </div>

        {errorValidacion && (
          <div className="text-danger small fw-semibold mb-3 d-flex align-items-center gap-2">
            <i className="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>
            <span>{errorValidacion}</span>
          </div>
        )}

        <div className="d-flex gap-2">
          <button
            type="submit"
            className="btn btn-primary fw-semibold d-inline-flex align-items-center gap-2"
          >
            <i
              className={`bi ${publicacionEditando ? 'bi-check-lg' : 'bi-send-fill'}`}
              aria-hidden="true"
            ></i>
            <span>{publicacionEditando ? 'Guardar cambios' : 'Publicar'}</span>
          </button>

          {publicacionEditando && (
            <button
              type="button"
              className="btn btn-outline-secondary d-inline-flex align-items-center gap-1"
              onClick={onCancelarEdicion}
            >
              <i className="bi bi-x-lg" aria-hidden="true"></i>
              <span>Cancelar</span>
            </button>
          )}
        </div>
      </div>
    </form>
  );
}