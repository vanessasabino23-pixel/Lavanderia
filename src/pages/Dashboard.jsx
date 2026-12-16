
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

export default function Dashboard() {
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
    <div className="dashboard">

      <header className="dashboard-topo">
        <div>
          <h1>LaveJá</h1>
          <p>Gestão de Lavanderia</p>
        </div>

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

      <main className="dashboard-conteudo">

        <div className="dashboard-titulo">
          <h2>Dashboard</h2>
          <p>Bem-vindo ao painel de controle da sua lavanderia.</p>
        </div>

        <div className="cards">
          <div className="card">
            <div className="card-icone">👥</div>
            <p>Total de Clientes</p>
            <h3>0</h3>
            <span>Clientes cadastrados</span>
          </div>

          <div className="card">
            <div className="card-icone">🧺</div>
            <p>Pedidos Hoje</p>
            <h3>0</h3>
            <span>Pedidos realizados hoje</span>
          </div>

          <div className="card">
            <div className="card-icone">💰</div>
            <p>Faturamento</p>
            <h3>R$ 0,00</h3>
            <span>Valor total recebido</span>
          </div>
        </div>

        <div className="dashboard-aviso">
          <h3>Bem-vindo ao LaveJá!</h3>
          <p>
            Aqui você pode acompanhar os clientes, os pedidos
            e o faturamento da sua lavanderia.
          </p>
        </div>

      </main>

      <footer className="dashboard-rodape">
        LaveJá - Gestão de Lavanderia
      </footer>

    </div>
  )
}
