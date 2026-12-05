import { useState, useEffect } from "react";
import TarefaCard from "../components/TarefaCard";
import Navbar from "../components/Navbar";
import BarraUsuario from "../components/BarraUsuario";

function ListaTarefas() {
  const [tarefas, setTarefas] = useState([]);

  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [prioridade, setPrioridade] = useState("");
  const [status, setStatus] = useState("");

  return (
    <div>
      <Navbar />
      <BarraUsuario nomeUsuario="Néfi" />

      <div className="container mt-4">
        <h1 className="mb-4">Tarefas</h1>

        <form onSubmit="" className="row g-2 mb-4">
          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Título"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Descrição"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
            />
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
              value={prioridade}
              onChange={(e) => setPrioridade(e.target.value)}
            >
              <option value="Baixa">Baixa</option>
              <option value="Média">Média</option>
              <option value="Alta">Alta</option>
            </select>
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Pendente">Pendente</option>
              <option value="Em Andamento">Em Andamento</option>
              <option value="Concluída">Concluída</option>
            </select>
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100" type="submit">
              + Nova Tarefa
            </button>
          </div>
        </form>

        <div className="row g-3">
          {tarefas.map((tarefa) => (
            <TarefaCard
              key={tarefa.id}
              titulo={tarefa.titulo}
              descricao={tarefa.descricao}
              prioridade={tarefa.prioridade}
              status={tarefa.status}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ListaTarefas;
