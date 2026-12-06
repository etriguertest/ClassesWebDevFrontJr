import { Link, useNavigate, useParams } from "react-router"
import { getTaskById, updateTask } from "../services/taskService"
import TaskForm from "./TaskForm"
import { useEffect, useState } from "react"
import ErrorAlert from "./common/ErrorAlert"
import Loading from "./common/Loading"



const EditTask = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [ task , setTask ] = useState(null)
  const [ loadError , setLoadError ] = useState(null)
  

  useEffect( () => {
    
    const fetchTask = async () => {
      try {
        setTask(await getTaskById(id) )
      } catch (err) {
        setLoadError(err.message)
      }
    }

    fetchTask()
  }, [id])

  console.log();
  

  const handleUpdate = async (changes) => {
    await updateTask(id, changes)
    navigate('/tasks')
  }
  
  if (loadError) {
    return(
      <ErrorAlert message={loadError}>
        <Link to="/tasks" className="alert-link">Volver al listado</Link>
      </ErrorAlert>
    )
  }

  if (!task) return <Loading message="Cragando datos de la tarea..." />

  return (
    <TaskForm
      heading={`Modificar tarea id: ${id}`}
      initialTask={task}
      submitLabel="Actualizar"
      submittingLabel= "Actualizando..."
      buttonClass="btn-warning"
      onSubmit={handleUpdate}
    />
  )
}
export default EditTask