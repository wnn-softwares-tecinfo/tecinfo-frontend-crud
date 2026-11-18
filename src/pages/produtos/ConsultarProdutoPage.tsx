import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  useGetProdutosQuery,
  useGetFamiliasQuery,
  useExcluirProdutoMutation,
  useAtualizarEstoqueMutation,
} from '../../services/api';
import { ProductFilters } from '../../components/products/ProductFilters';
import { ProductTable } from '../../components/products/ProductTable';
import { RoutesNames, getProductDetailsRoute } from '../../globals';
import { getErrorMessage } from '../../utils/errorHandler';

/**
 * Página de Consulta de Produtos (SOLID - SRP).
 * Orquestra filtros, queries do RTK Query e ações de exclusão/estoque,
 * delegando a renderização visual para ProductFilters e ProductTable.
 */
export function ConsultarProdutoPage() {
  const navigate = useNavigate();
  const [busca, setBusca] = useState('');
  const [familia, setFamilia] = useState('');
  const [mostrarJson, setMostrarJson] = useState(false);

  const { data: familias = [] } = useGetFamiliasQuery();
  const { data: produtos = [], isLoading, isFetching, error } = useGetProdutosQuery({
    busca: busca.trim() || undefined,
    familia: familia || undefined,
  });

  const [excluirProduto] = useExcluirProdutoMutation();
  const [atualizarEstoque] = useAtualizarEstoqueMutation();

  const handleExcluir = async (id: string, nome: string) => {
    if (window.confirm(`Tem certeza que deseja excluir o produto "${nome}"?`)) {
      try {
        await excluirProduto(id).unwrap();
      } catch (err: unknown) {
        alert(getErrorMessage(err, 'Falha ao excluir produto.'));
      }
    }
  };

  const handleAlterarEstoque = async (id: string, quantidadeDelta: number) => {
    try {
      await atualizarEstoque({ id, quantidadeDelta }).unwrap();
    } catch (err: unknown) {
      alert(getErrorMessage(err, 'Falha ao atualizar estoque.'));
    }
  };

  return (
    <div className="mr-page-container">
      <div className="mr-page-header-row">
        <h2 className="mr-page-title">CONSULTA DE PRODUTOS</h2>
        <button
          type="button"
          onClick={() => navigate(RoutesNames.productsRegister)}
          className="mr-btn-primary"
        >
          + CADASTRAR NOVO PRODUTO
        </button>
      </div>

      <ProductFilters
        busca={busca}
        onBuscaChange={setBusca}
        familia={familia}
        onFamiliaChange={setFamilia}
        familias={familias}
        mostrarJson={mostrarJson}
        onToggleJson={() => setMostrarJson((prev) => !prev)}
      />

      {isLoading && <p className="mr-status-text">Carregando produtos...</p>}
      {isFetching && !isLoading && <p className="mr-status-text updating">Atualizando dados...</p>}

      {error && (
        <div className="mr-alert-error">
          {getErrorMessage(error, 'Erro ao carregar produtos. Verifique se o backend está ligado na porta 3000.')}
        </div>
      )}

      {!isLoading && (
        <ProductTable
          produtos={produtos}
          onAlterarEstoque={handleAlterarEstoque}
          onDetalhes={(id) => navigate(getProductDetailsRoute(id))}
          onExcluir={handleExcluir}
        />
      )}

      {/* Visualizador de JSON para os Alunos */}
      {mostrarJson && (
        <div className="mr-json-viewer">
          <h4>Payload bruto da API (RTK Query Cache):</h4>
          <pre>{JSON.stringify(produtos, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
