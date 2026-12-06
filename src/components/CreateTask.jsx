import { useNavigate } from "react-router"
import { createTask } from "../services/taskService"
import TaskForm from "./TaskForm"

const CreateTask = () => {
  const navigate = useNavigate()

  const handleCreate = async (task) => {
    await createTask(task)
    navigate('/tasks')
  }

  return (
    <TaskForm
      heading="Crear Tarea"
      submitLabel="Guardar"
      submittingLabel= "Guardando..."
      onSubmit={handleCreate}
    />
  )
}
export default CreateTask