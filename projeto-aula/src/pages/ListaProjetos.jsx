import { useState } from "react";
import ProjetoCard from "../components/ProjetoCard";
import Navbar from "../components/Navbar";
import BarraUsuario from "../components/BarraUsuario";

function ListaProjetos() {
  const [projetos, setProjetos] = useState([
    {
      id: 2001,
      titulo: "Portal de Gestão de Tarefas",
      responsavel: "Ana Souza",
      status: "Em andamento",
      prioridade: "alta",
    },
    {
      id: 2002,
      titulo: "Integração de API de Relatórios",
      responsavel: "Carlos Lima",
      status: "Pendente",
      prioridade: "média",
    },
    {
      id: 2003,
      titulo: "Padronização de Componentes UI",
      responsavel: "Mariana Silva",
      status: "Concluído",
      prioridade: "baixa",
    },
  ]);

  return (
    <div>
      <Navbar />
      <BarraUsuario nomeUsuario="Néfi" />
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
  );
}

export default ListaProjetos;