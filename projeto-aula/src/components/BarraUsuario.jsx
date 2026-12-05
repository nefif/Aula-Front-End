function BarraUsuario({ nomeUsuario }) {
  return (
    <div className="bg-white border-bottom px-4 py-2 d-flex align-items-center gap-3">
      <span>Bem-vindo(a), <strong>{nomeUsuario}</strong>!</span>
      <a href="login.html" className="btn btn-outline-danger btn-sm">Deslogar</a>
    </div>
  );
}

export default BarraUsuario