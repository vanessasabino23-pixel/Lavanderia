
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Cabecalho.css'

function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false)
  const navigate = useNavigate()

  function irPara(pagina) {
    navigate(pagina)
    setMenuAberto(false)
  }

  function sair() {
    localStorage.removeItem('logado')
    navigate('/')
  }

  return (
    <header className="cabecalho">
      <h2>LaveJá</h2>

      <div className="usuario-menu">
        <button
          className="botao-usuario"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          Olá, Cliente! ▼
        </button>

        {menuAberto && (
          <div className="menu-dropdown">
            <button onClick={() => irPara('/dashboard')}>Dashboard</button>
            <button onClick={() => irPara('/tipos')}>Tipos de Lavagem</button>
            <button onClick={() => irPara('/clientes')}>Clientes</button>
            <button onClick={() => irPara('/pedidos')}>Pedidos</button>
            <button onClick={sair}>Sair</button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Cabecalho
