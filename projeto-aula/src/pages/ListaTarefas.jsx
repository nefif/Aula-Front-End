import { useState, useEffect } from "react";
import TarefaCard from "../components/TarefaCard";
import Navbar from "../components/Navbar";
import BarraUsuario from "../components/BarraUsuario";

function ListaTarefas() {
  const [tarefas, setTarefas] = useState([
    {
      id: 1001,
      titulo: "Estudar",
      descricao: "Estudar cap 3",
      status: "Concluída",
      prioridade: "alta",
    },
    {
      id: 1002,
      titulo: "Estudar",
      descricao: "Estudar cap 3",
      status: "Bloqueado",
      prioridade: "alta",
    },
    {
      id: 1002,
      titulo: "Estudar",
      descricao: "Estudar cap 3",
      status: "Em Andamento",
      prioridade: "alta",
    },
  ]);

  return (
    <div>
      <Navbar />
      <BarraUsuario nomeUsuario="Néfi" />

      <div className="container mt-4">
        <h1 className="mb-4">Tarefas</h1>

        <form onSubmit="" className="row g-2 mb-4">
          <div className="col-md-3">
            <input className="form-control" placeholder="Título" />
          </div>
          <div className="col-md-3">
            <input className="form-control" placeholder="Descrição" />
          </div>
          <div className="col-md-2">
            <select className="form-select">
              <option value="Baixa">Baixa</option>
              <option value="Média">Média</option>
              <option value="Alta">Alta</option>
            </select>
          </div>
          <div className="col-md-2">
            <select className="form-select">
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
