import { useState, useEffect } from 'react'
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
  );
}

export default ListaTarefas;
