import { useState } from "react";
import UsuarioCard from "../components/UsuarioCard";
import Navbar from "../components/Navbar";
import BarraUsuario from "../components/BarraUsuario";

function ListaUsuarios() {
  const [usuarios, setUsuarios] = useState([]);


  return (
    <div>
      <Navbar />
      <BarraUsuario nomeUsuario="Néfi" />

      <div className="container mt-4">
        <h1 className="mb-4">Usuários</h1>

        <form onSubmit='' className="row g-2 mb-4">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Nome"
            />
          </div>
          <div className="col-md-3">
            <input
              type="email"
              className="form-control"
              placeholder="E-mail"
             />
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
             >
              <option value="não-admin">Não-admin</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
            >
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
            </select>
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100" type="submit">
              + Novo Usuário
            </button>
          </div>
        </form>

        <div className="row g-3">
          {usuarios.map((usuario) => (
            <UsuarioCard
              key={usuario.id}
              id={usuario.id}
              nome={usuario.nome}
              papel={usuario.papel}
              status={usuario.status}
              email={usuario.email}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ListaUsuarios;