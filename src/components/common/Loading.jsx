const Loading = ({message = 'Cargando...'}) => {
  return (
    <div className="loading">
      <div className="spinner-border text-primary" role="status">Girando</div>
      <p>{message}</p>
    </div>
  )
}
export default Loading