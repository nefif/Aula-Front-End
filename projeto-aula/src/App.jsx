import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import ListaTarefas from './pages/ListaTarefas' 
import ListaProjetos from './pages/ListaProjetos'
import ListaUsuarios from './pages/ListaUsuarios'
import AreaTrabalho from './pages/AreaTrabalho'
import UseEffectPlayground from './pages/UseEffectPlayground'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Login/>}></Route>
      <Route path='/area-trabalho' element={<AreaTrabalho/>}></Route>
      <Route path='/lista-tarefas' element={<ListaTarefas/>}></Route>
      <Route path='/lista-projetos' element={<ListaProjetos/>}></Route>
      <Route path='/lista-usuarios' element={<ListaUsuarios/>}></Route>
    </Routes>
  )
}

export default App