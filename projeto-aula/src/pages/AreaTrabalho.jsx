import { useState } from "react";
import Navbar from "../components/Navbar";
import BarraUsuario from "../components/BarraUsuario";
import CardResumo from "../components/CardResumo";

function AreaTrabalho() {
  const [indicadores, setIndicadores] = useState([
    { id: 1, titulo: "Projetos Pendentes", valor: 4, cor: "warning" },
    { id: 2, titulo: "Projetos Concluídos", valor: 4, cor: "success" },
    { id: 3, titulo: "Tarefas Pendentes", valor: 4, cor: "warning" },
    { id: 4, titulo: "Tarefas Pendentes", valor: 4, cor: "success" },
  ]);

  function renderIndicadores() {
    if (indicadores === null)
      return (
        <p className="text-muted text-center">Carregando indicadores...</p>
      );

    if (indicadores.length === 0)
      return (
        <p className="text-muted text-center">Nenhum incador encontrado.</p>
      );

    return (
      <div class="row g-4 justify-content-center">
        {indicadores.map((indicador) => (
          <CardResumo
            key={indicador.id}
            titulo={indicador.titulo}
            valor={indicador.valor}
            cor={indicador.cor}
          />
        ))}
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <BarraUsuario nomeUsuario="Néfi" />
      <div class="container my-5">
        <h4 class="mb-4 text-center">Área de Trabalho</h4>

        {renderIndicadores()}
      </div>
    </div>
  );
}

export default AreaTrabalho;
