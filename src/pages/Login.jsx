
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')

  const navigate = useNavigate()

  function entrar(event) {
    event.preventDefault()

    if (email == 'teste@teste.com' && senha == '123456') {
      localStorage.setItem('logado', 'true')
      navigate('/dashboard')
    } else {
      alert('Email ou senha incorretos!')
    }
  }

  return (
    <div className="login">
      <div className="login-caixa">

        <h1>LaveJá</h1>
        <p>Gestão de Lavanderia</p>

        <h2>Bem-vindo!</h2>
        <p>Entre com seus dados para continuar.</p>

        <form onSubmit={entrar}>

          <div>
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Digite seu email"
              required
            />
          </div>

          <div>
            <label>Senha:</label>
            <input
              type="password"
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              placeholder="Digite sua senha"
              required
            />
          </div>

          <button type="submit">Entrar</button>

        </form>

      </div>
    </div>
  )
}

export default Login
