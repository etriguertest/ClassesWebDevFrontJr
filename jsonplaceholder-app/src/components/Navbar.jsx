import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark shadow-sm sticky-top">
      <div className="container" style={{ maxWidth: 1020 }}>
        <NavLink to="/" className="navbar-brand fw-bold text-info">
          🌐 JSONPlaceholder Explorer WDFRT1
        </NavLink>

        <div className="navbar-nav ms-auto gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link px-3 rounded ${isActive ? 'active bg-primary text-white fw-semibold' : ''}`
            }
          >
            Inicio
          </NavLink>
          <NavLink
            to="/usuarios"
            className={({ isActive }) =>
              `nav-link px-3 rounded ${isActive ? 'active bg-primary text-white fw-semibold' : ''}`
            }
          >
            Usuarios
          </NavLink>
          <NavLink
            to="/publicaciones"
            className={({ isActive }) =>
              `nav-link px-3 rounded ${isActive ? 'active bg-primary text-white fw-semibold' : ''}`
            }
          >
            Publicaciones
          </NavLink>
          <NavLink
            to="/usuarios/1/publicaciones"
            className={({ isActive }) =>
              `nav-link px-3 rounded ${isActive ? 'active bg-primary text-white fw-semibold' : ''}`
            }
          >
            Detalle por Usuario
          </NavLink>
        </div>
      </div>
    </nav>
  );
}