export interface Produto {
  id: string;
  codigoBarras: string;
  codigo: string;
  nomeProduto: string;
  marca: string;
  familia: string;
  fornecedor: string;
  custo: number;
  promocional: boolean;
  precoVenda: number;
  descontoAvista: number;
  precoPrazo: number;
  taxaLucro: number;
  estoqueMinimo: number;
  estoqueAtual: number;
  unidade: string;
  validade?: string;
  garantia?: string;
  criadoEm?: string;
  atualizadoEm?: string;
}

export interface CriarProdutoDTO {
  codigoBarras: string;
  codigo?: string;
  nomeProduto: string;
  marca?: string;
  familia?: string;
  fornecedor?: string;
  custo: number;
  promocional?: boolean;
  precoVenda: number;
  descontoAvista?: number;
  precoPrazo?: number;
  taxaLucro?: number;
  estoqueMinimo?: number;
  estoqueAtual?: number;
  unidade?: string;
  validade?: string;
  garantia?: string;
}

export interface AtualizarProdutoDTO extends Partial<CriarProdutoDTO> {}

export interface FiltrosProduto {
  busca?: string;
  familia?: string;
  promocional?: boolean;
}
