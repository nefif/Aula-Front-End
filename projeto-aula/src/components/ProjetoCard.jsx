function ProjetoCard({ id, titulo, responsavel, status, prioridade }) {
  return (
    <div className="col-md-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title">{titulo}</h5>
          <p className="card-text text-muted mb-2">
            <strong>Responsável:</strong> {responsavel || "Não atribuído"}
          </p>
          <p className="mb-1">
            <span className="badge bg-secondary">{prioridade}</span>
          </p>
          <p className="mb-2">
            <span className="badge bg-info text-dark">{status}</span>
          </p>
          <button class="btn btn-warning btn-sm me-2">Editar</button>
          <button class="btn btn-danger btn-sm">Excluir</button>
        </div>
      </div>
    </div>
  );
}

export default ProjetoCard;