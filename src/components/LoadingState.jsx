function LoadingState({ isLoading, error, reload }) {
  if (isLoading) {
    return <p className="page-panel" role="status">Загрузка данных…</p>
  }

  return (
    <div className="page-panel" role="alert">
      <p>{error}</p>
      <button type="button" className="button-link" onClick={reload}>
        Повторить загрузку
      </button>
    </div>
  )
}

export default LoadingState
