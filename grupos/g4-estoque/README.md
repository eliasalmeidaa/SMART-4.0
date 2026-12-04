# Estação Estoque - Smart 4.0 (Grupo 4)

Versão de demonstração da tela da estação Estoque, usada para publicar no Vercel.

Aqui não existe conexão com a planta. Colocamos um simulador que roda no próprio navegador e faz o papel do CLP, do MES e do Gestor de Estoque, para que a tela possa ser vista e testada fora da aula. Por isso a página mostra uma faixa no topo avisando que é uma demonstração com dados simulados.

A versão que conecta de verdade na máquina é outro projeto e não foi alterada.

## O que dá para testar

Na tela aparecem o magazine com as 28 posições, o painel da estação, a fila de pedidos e os eventos.

Também é possível criar um pedido de 1 a 3 andares, escolhendo a cor dos blocos e as lâminas. O sistema mostra de qual posição cada bloco vai sair e, depois da confirmação, o pedido passa pelas etapas: criado no MES, carregado no CLP, OP iniciada, blocos retirados e saída do Estoque para a esteira.

Os tempos foram baseados no teste que fizemos na bancada. Ao recarregar a página, tudo volta ao início.

## Como rodar no computador

É preciso ter o Node.js instalado (versão 18 ou mais nova).

```bash
npm install
npm run dev
```

A tela abre em http://localhost:8083.

Para gerar os arquivos do site, use `npm run build`. Eles ficam na pasta `dist`.

## Como publicar no Vercel

1. Suba esta pasta para um repositório no GitHub.
2. No Vercel, clique em Add New > Project e escolha o repositório.
3. Clique em Deploy.

As configurações já estão no arquivo `vercel.json`, então não é preciso alterar nada. Depois disso, cada `git push` atualiza o site no mesmo endereço.

## Organização das pastas

- `compartilhado/contrato.js`: formato dos dados da estação, o mesmo da versão oficial.
- `src/demo/simulador.js`: simulador da planta.
- `src/demo/pedidos.js`: regras para escolher a posição dos blocos e montar a prévia do pedido.
- `src/api/cliente.js`: liga a tela ao simulador.
- `src/componentes`: componentes da tela.
