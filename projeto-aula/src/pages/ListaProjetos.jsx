import { useState } from "react";
import ProjetoCard from "../components/ProjetoCard";
import Navbar from "../components/Navbar";
import BarraUsuario from "../components/BarraUsuario";

function ListaProjetos() {
  const [projetos, setProjetos] = useState([]);



  return (
    <div>
      <Navbar />
      <BarraUsuario nomeUsuario="Néfi" />

      <div className="container mt-4">
        <h1 className="mb-4">Projetos</h1>

        <form onSubmit='' className="row g-2 mb-4">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Título"
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Responsável"
            />
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
            >
              <option value="baixa">Baixa</option>
              <option value="média">Média</option>
              <option value="alta">Alta</option>
            </select>
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
            >
              <option value="Pendente">Pendente</option>
              <option value="Em andamento">Em andamento</option>
              <option value="Concluído">Concluído</option>
            </select>
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100" type="submit">
              + Novo Projeto
            </button>
          </div>
        </form>

        <div className="row g-3">
          {projetos.map((projeto) => (
            <ProjetoCard
              key={projeto.id}
              id={projeto.id}
              titulo={projeto.titulo}
              responsavel={projeto.responsavel}
              status={projeto.status}
              prioridade={projeto.prioridade}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ListaProjetos;