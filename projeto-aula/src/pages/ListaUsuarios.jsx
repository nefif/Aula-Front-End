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

  return (
    <div>
      <Navbar />
      <BarraUsuario nomeUsuario="Néfi" />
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
  );
}

export default ListaUsuarios;