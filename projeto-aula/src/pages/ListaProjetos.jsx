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

  const [titulo, setTitulo] = useState("");
  const [responsavel, setResponsavel] = useState("");
  const [prioridade, setPrioridade] = useState("baixa");
  const [status, setStatus] = useState("Pendente");

  function handleSubmit(event) {
    event.preventDefault();

    if (!titulo.trim() || !responsavel.trim()) {
      return;
    }

    const novoProjeto = {
      id: Date.now(),
      titulo: titulo.trim(),
      responsavel: responsavel.trim(),
      prioridade,
      status,
    };

    setProjetos([...projetos, novoProjeto]);
    setTitulo("");
    setResponsavel("");
    setPrioridade("baixa");
    setStatus("Pendente");
  }

  return (
    <div>
      <Navbar />
      <BarraUsuario nomeUsuario="Néfi" />

      <div className="container mt-4">
        <h1 className="mb-4">Projetos</h1>

        <form onSubmit={handleSubmit} className="row g-2 mb-4">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Título"
              value={titulo}
              onChange={(event) => setTitulo(event.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Responsável"
              value={responsavel}
              onChange={(event) => setResponsavel(event.target.value)}
            />
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
              value={prioridade}
              onChange={(event) => setPrioridade(event.target.value)}
            >
              <option value="baixa">Baixa</option>
              <option value="média">Média</option>
              <option value="alta">Alta</option>
            </select>
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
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