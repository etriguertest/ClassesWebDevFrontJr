import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Inicio from './pages/Inicio.jsx';
import Usuarios from './pages/Usuarios.jsx';
import Publicaciones from './pages/Publicaciones.jsx';
import DetalleUsuario from './pages/DetalleUsuario.jsx';

export default function App() {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar />
      <main className="container py-4 flex-grow-1" style={{ maxWidth: 1020 }}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/publicaciones" element={<Publicaciones />} />
          <Route path="/usuarios/:id/publicaciones" element={<DetalleUsuario />} />
        </Routes>
      </main>
    </div>
  );
}
