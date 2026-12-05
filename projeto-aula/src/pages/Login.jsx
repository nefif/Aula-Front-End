import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    setSucesso('')
    if (usuario === '' || senha === ''){
      setErro('Preencha usúario e senha')
      setSucesso('')
      return
    }
    setErro('')
    setSucesso('Login realizado com sucesso!')
    console.log('Login Enviado')
    navigate('/area-trabalho')

  }

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="card shadow p-4"
        style={{ width: "100%", maxWidth: "400px" }}
      >
        <div className="card-body">
          <h3 className="text-center mb-1">Sistema Gestor de Projetos</h3>
          <p className="text-center text-muted mb-4">Acesse sua conta</p>
          <form action="area-trabalho.html" method="get" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="usuario" className="form-label">
                Nome de usuário
              </label>
              <input
                type="text"
                className="form-control"
                id="usuario"
                name="usuario"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="Digite seu usuário"
              />
            </div>
            <div className="mb-2">
              <label htmlFor="senha" className="form-label">
                Senha
              </label>
              <input
                type="password"
                className="form-control"
                id="senha"
                name="senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Digite sua senha"
              />
            </div>
            <div className="mb-3 text-end">
              <a
                href="#"
                data-bs-toggle="modal"
                data-bs-target="#modalEsqueciSenha"
              >
                Esqueci minha senha
              </a>

              {erro && <div className="alert alert-danger text-center">{erro}</div>}
              {sucesso && <div className="alert alert-success text-center">{sucesso}</div>}
            
            </div>
            <button type="submit" className="btn btn-primary w-100 mb-2">
              Entrar
            </button>
            <a
              href="cadastro-usuario.html"
              className="btn btn-outline-secondary w-100"
            >
              Cadastrar Usuário
            </a>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
