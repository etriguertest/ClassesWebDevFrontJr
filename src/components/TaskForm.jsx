import { useState } from "react"
import ErrorAlert from "./common/ErrorAlert"
import { Link } from "react-router"

const TaskForm = ({ 
  heading,
  initialTask = {title: '', progress: 0},
  submitLabel,
  submittingLabel,
  buttonClass = 'btn-success',
  onSubmit,
}) => {

  const [title, setTitle] = useState(initialTask.title)
  const [progress, setProgress] = useState(initialTask.progress)
  const [error, setError] = useState(null)
  const [submiting, setSubmiting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setSubmiting(true)
      setError(null)

      await onSubmit({ title, progress: Number(progress) })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmiting(false)
    }
  }

  return (
    <section className="panel">
      <h3>{heading}</h3>
      
      <ErrorAlert message={error} />
      
      <form onSubmit={handleSubmit}>
        
        <label className="form-field">Tarea</label>
        <input
          className="form-control"
          value={title}
          onChange={ (e) => setTitle(e.target.value) }
          required
        />
        
        <label className="form-field">Avance ({progress}%)</label>
        <input
          type="number"
          className="form-control"
          value={progress}
          onChange={ (e) => setProgress(e.target.value) }
          min={0}
          max={100}
          required
        />

        <div className="form-actions">
          <button className={`btn ${buttonClass}`} disabled={submiting}>
            {submiting ? submittingLabel : submitLabel}
          </button>
          <Link to="/tasks" className="btn btn-outline-secondary" >Cancelar</Link>
        </div>

      </form>
    </section>
  )
}
export default TaskForm