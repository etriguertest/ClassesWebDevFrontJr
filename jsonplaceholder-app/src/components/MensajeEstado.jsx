export default function MensajeEstado({ tipo = 'info', texto }) {
  if (!texto) return null;

  const configPorTipo = {
    exito: {
      clase: 'alert-success',
      icono: 'bi-check-circle-fill',
    },
    error: {
      clase: 'alert-danger',
      icono: 'bi-exclamation-octagon-fill',
    },
    vacio: {
      clase: 'alert-warning',
      icono: 'bi-exclamation-triangle-fill',
    },
    info: {
      clase: 'alert-info',
      icono: 'bi-info-circle-fill',
    },
  };

  const actual = configPorTipo[tipo] || configPorTipo.info;

  return (
    <div
      className={`alert ${actual.clase} shadow-sm d-flex align-items-center gap-2`}
      role="alert"
    >
      <i className={`bi ${actual.icono} fs-5 flex-shrink-0`} aria-hidden="true"></i>
      <span>{texto}</span>
    </div>
  );
}