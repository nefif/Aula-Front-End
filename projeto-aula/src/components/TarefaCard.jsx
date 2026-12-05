function TarefaCard({titulo, descricao, prioridade, status, onEditar, onExcluir}) {

  const CORES_STATUS = {
  'Pendente': 'warning',
  'Em Andamento': 'info',
  'Concluída': 'success',
  'Cancelado': 'danger',
  'Bloqueado' : 'dark',
}

  function corStatus(status){
    return CORES_STATUS[status]
  }


  return (
    <div className="col-md-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title">{titulo}</h5>
          <p className="card-text">{descricao || ""}</p>
          <p className="mb-1">
            <span className="badge bg-secondary">{prioridade}</span>
          </p>
          <p className="mb-2">
          <span className={`badge bg-${corStatus(status)}`}>{status}</span>
          </p>
          <button class="btn btn-warning btn-sm me-2" onClick={onEditar}>Editar</button>
          <button class="btn btn-danger btn-sm" onClick={onExcluir}>Excluir</button>
        </div>
      </div>
    </div>
  );
}

export default TarefaCard;
