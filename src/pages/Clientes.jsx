import { useState } from 'react'

function Clientes() {

  const [clientes, setClientes] = useState([])
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')

  function adicionarCliente(e) {
    e.preventDefault()

    const novoCliente = {
      id: Date.now(),
      nome: nome,
      telefone: telefone
    }

    setClientes([...clientes, novoCliente])

    setNome('')
    setTelefone('')
  }

  return (
    <div>

      <h2>Clientes</h2>

      <form onSubmit={adicionarCliente}>

        <p>Nome:</p>
        <input
          type="text"
          placeholder="Digite o nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <p>Telefone:</p>
        <input
          type="text"
          placeholder="Digite o telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">Cadastrar</button>

      </form>

      <h3>Lista de Clientes</h3>

      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Telefone</th>
          </tr>
        </thead>

        <tbody>
          {clientes.map((cliente) => (
            <tr key={cliente.id}>
              <td>{cliente.nome}</td>
              <td>{cliente.telefone}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  )
}

export default Clientes
