// Hook principal da tela: tudo o que chega do gateway em tempo real.

import { useEffect, useState } from 'react';
import { cliente } from '../api/cliente.js';
import { estadoVazio } from '../../compartilhado/contrato.js';

const MAX_EVENTOS = 15;
let sequencia = 0;
const comId = (e) => ({ ...e, id: `${e.timestamp}-${e.evento}-${sequencia++}` });

export function useEstacao() {
  const [estado, setEstado] = useState(estadoVazio);
  const [gateway, setGateway] = useState('conectando');
  const [eventos, setEventos] = useState([]);
  const [fila, setFila] = useState([]);
  const [acompanhamento, setAcompanhamento] = useState([]);
  const [diagnostico, setDiagnostico] = useState(null);

  useEffect(() => {
    let ativo = true;
    const se = (fn) => (...args) => ativo && fn(...args);
    const fechar = cliente.conectar({
      onConexao: se(setGateway),
      onEstado: se(setEstado),
      onDiagnostico: se(setDiagnostico),
      onFila: se(setFila),
      onEventos: se((lista) => setEventos(lista.slice(0, MAX_EVENTOS).map(comId))),
      onEvento: se((ev) => setEventos((l) => [comId(ev), ...l].slice(0, MAX_EVENTOS))),
      onPedido: se((ac) =>
        setAcompanhamento((lista) => {
          const sem = lista.filter((a) => a.codigo !== ac.codigo);
          return [ac, ...sem].sort((a, b) => (b.criadoEm ?? '').localeCompare(a.criadoEm ?? '')).slice(0, 5);
        }),
      ),
    });
    return () => {
      ativo = false;
      fechar();
    };
  }, []);

  const online = gateway === 'conectado';
  return {
    gateway,
    online,
    // Sem gateway, nada é mostrado como atual: volta ao estado vazio (tudo desconectado).
    estado: online ? estado : estadoVazio(),
    eventos,
    fila: online ? fila : [],
    acompanhamento,
    diagnostico: online ? diagnostico : null,
    setEstado,
  };
}
