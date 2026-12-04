// Erro padrão da API (seção 5.1 do contrato): { erro: "CODIGO", mensagem: "texto" }.
export class ErroEstoque extends Error {
  constructor(codigo, mensagem, status = 0) {
    super(mensagem);
    this.name = 'ErroEstoque';
    this.codigo = codigo;
    this.status = status;
  }
}
