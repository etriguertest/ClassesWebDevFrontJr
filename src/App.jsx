import { BrowserRouter, Routes, Route, Link } from 'react-router'
import Home from './components/Home'
import ShowTasks from './components/ShowTasks'
import CreateTask from './components/CreateTask'
import EditTask from './components/EditTask'
import ComingSoon from './components/CommingSoon'

function App() {
  //const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      {/* La barra queda fuera de <Routes>, por eso se ve en todas las vistas */}
      <nav className="app-nav">
        <div className="app-container">
          <Link to="/" className="brand">
            Gestor de Proyectos
          </Link>
          <div className="links">
            <Link to="/">Inicio</Link>
            <Link to="/tasks">Tareas</Link>
          </div>
        </div>
      </nav>

      <main className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/tasks" element={<ShowTasks />} />
          <Route path="/tasks/create" element={<CreateTask />} />
          <Route path="/tasks/edit/:id" element={<EditTask />} />

          <Route path="/people" element={<ComingSoon title="Personas" />} />
          <Route path="/assignments" element={<ComingSoon title="Tareas - Personas" />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
