import type { Produto } from '../../types/produto.types';

interface ProductTableProps {
  produtos: Produto[];
  onAlterarEstoque: (id: string, delta: number) => void;
  onDetalhes: (id: string) => void;
  onExcluir: (id: string, nome: string) => void;
}

/**
 * Tabela de exibição e ações de produtos (SOLID - SRP).
 * Renderiza as linhas, formata moedas/estoque e despacha eventos para a página.
 */
export function ProductTable({
  produtos,
  onAlterarEstoque,
  onDetalhes,
  onExcluir,
}: ProductTableProps) {
  if (produtos.length === 0) {
    return (
      <div className="mr-empty-state">
        <p>Nenhum produto encontrado com os filtros aplicados.</p>
      </div>
    );
  }

  return (
    <div className="mr-table-responsive">
      <table className="mr-data-table">
        <thead>
          <tr>
            <th>Código</th>
            <th>Nome do Produto</th>
            <th>Família</th>
            <th>Preço Venda</th>
            <th>Estoque</th>
            <th>Ações de Estoque</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((p) => (
            <tr key={p.id}>
              <td className="bold">{p.codigo}</td>
              <td>
                <strong>{p.nomeProduto}</strong>
                {p.promocional && <span className="mr-badge-promo">PROMO</span>}
                <div className="mr-sub-text">Barras: {p.codigoBarras}</div>
              </td>
              <td>{p.familia}</td>
              <td className="price">
                R$ {Number(p.precoVenda).toFixed(2).replace('.', ',')}
                <div className="mr-sub-text">Custo: R$ {Number(p.custo).toFixed(2)}</div>
              </td>
              <td>
                <span
                  className={`mr-stock-badge ${
                    p.estoqueAtual <= p.estoqueMinimo ? 'low' : 'normal'
                  }`}
                >
                  {p.estoqueAtual} {p.unidade}
                </span>
              </td>
              <td>
                <div className="mr-stock-controls">
                  <button
                    type="button"
                    onClick={() => onAlterarEstoque(p.id, -1)}
                    className="mr-btn-stock minus"
                    title="Diminuir 1 do estoque"
                  >
                    -1
                  </button>
                  <button
                    type="button"
                    onClick={() => onAlterarEstoque(p.id, 1)}
                    className="mr-btn-stock plus"
                    title="Aumentar 1 no estoque"
                  >
                    +1
                  </button>
                </div>
              </td>
              <td>
                <button
                  type="button"
                  onClick={() => onDetalhes(p.id)}
                  className="mr-btn-outline"
                  style={{ marginRight: '6px', fontSize: '0.75rem', padding: '3px 8px' }}
                  title="Ver detalhes e editar produto"
                >
                  Detalhes / Editar
                </button>
                <button
                  type="button"
                  onClick={() => onExcluir(p.id, p.nomeProduto)}
                  className="mr-btn-delete"
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
