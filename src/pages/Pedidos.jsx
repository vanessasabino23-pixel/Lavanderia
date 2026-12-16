export default function Pedidos() {
  return (
    <div>
      <h2>Pedidos</h2>
      <p>Lista de pedidos da lavanderia</p>

      <table>
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Tipo de Lavagem</th>
            <th>Status</th>
            <th>Valor</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Exemplo: Maria</td>
            <td>Lavagem Completa</td>
            <td>Em andamento</td>
            <td>R$ 45,00</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}