function UsuarioCard({ id, nome, papel, status, email }) {
  return (
    <div className="col-md-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title">{nome}</h5>
          <p className="card-text text-muted mb-2">{email}</p>
          <p className="mb-1">
            <span className={`badge ${papel === "admin" ? "bg-primary" : "bg-secondary"}`}>
              {papel === "admin" ? "Admin" : "Não-admin"}
            </span>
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

export default UsuarioCard;