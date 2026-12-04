import { useState } from 'react';
import { useEstacao } from './hooks/useEstacao.js';
import { Cabecalho } from './componentes/Cabecalho.jsx';
import { Magazine } from './componentes/Magazine.jsx';
import { NovoPedido } from './componentes/NovoPedido.jsx';
import { Acompanhamento } from './componentes/Acompanhamento.jsx';
import { PainelStatus } from './componentes/PainelStatus.jsx';
import { Pedidos } from './componentes/Pedidos.jsx';
import { Eventos } from './componentes/Eventos.jsx';
import { Diagnostico } from './componentes/Diagnostico.jsx';

export default function App() {
  const e = useEstacao();
  const [destaque, setDestaque] = useState([]); // posições da prévia do pedido, destacadas no magazine

  return (
    <div className="estoque-app">
      <div className="estoque-faixa-demo" role="note">
        <strong>VERSÃO DE DEMONSTRAÇÃO</strong> — dados simulados no navegador, sem conexão com a planta Smart 4.0.
      </div>
      <Cabecalho estado={e.estado} gateway={e.gateway} />
      {!e.online && (
        <div className="estoque-faixa-offline" role="alert">
          <strong>Sem conexão com o gateway.</strong> Aguarde, o simulador está iniciando.
        </div>
      )}
      <main className="estoque-layout">
        <div className="estoque-coluna-principal">
          <Magazine estado={e.estado} online={e.online} destaque={destaque} />
          <NovoPedido estado={e.estado} online={e.online} onPrevia={setDestaque} />
          <Acompanhamento lista={e.acompanhamento} />
          <Pedidos fila={e.fila} online={e.online} mesOnline={e.estado.conexao.mes} />
        </div>
        <aside className="estoque-coluna-lateral">
          <PainelStatus status={e.estado.status} eixos={e.estado.eixos} ordem={e.estado.ordem} clpOnline={e.online && e.estado.conexao.clp} />
          <Diagnostico diagnostico={e.diagnostico} gateway={e.gateway} />
          <Eventos eventos={e.eventos} />
        </aside>
      </main>
    </div>
  );
}
