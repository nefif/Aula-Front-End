import { useState } from "react";
import UsuarioCard from "../components/UsuarioCard";
import Navbar from "../components/Navbar";
import BarraUsuario from "../components/BarraUsuario";

function ListaUsuarios() {
  const [usuarios, setUsuarios] = useState([
    {
      id: 3001,
      nome: "Néfi Fernandes",
      papel: "admin",
      status: "Ativo",
      email: "nefi@exemplo.com",
    },
    {
      id: 3002,
      nome: "Beatriz Costa",
      papel: "não-admin",
      status: "Ativo",
      email: "beatriz.costa@exemplo.com",
    },
    {
      id: 3003,
      nome: "Lucas Rocha",
      papel: "não-admin",
      status: "Inativo",
      email: "lucas.rocha@exemplo.com",
    },
  ]);

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [papel, setPapel] = useState("não-admin");
  const [status, setStatus] = useState("Ativo");

  function handleSubmit(event) {
    event.preventDefault();

    if (!nome.trim() || !email.trim()) {
      return;
    }

    const novoUsuario = {
      id: Date.now(),
      nome: nome.trim(),
      email: email.trim(),
      papel,
      status,
    };

    setUsuarios([...usuarios, novoUsuario]);
    setNome("");
    setEmail("");
    setPapel("não-admin");
    setStatus("Ativo");
  }

  return (
    <div>
      <Navbar />
      <BarraUsuario nomeUsuario="Néfi" />

      <div className="container mt-4">
        <h1 className="mb-4">Usuários</h1>

        <form onSubmit={handleSubmit} className="row g-2 mb-4">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Nome"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              type="email"
              className="form-control"
              placeholder="E-mail"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
              value={papel}
              onChange={(event) => setPapel(event.target.value)}
            >
              <option value="não-admin">Não-admin</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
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