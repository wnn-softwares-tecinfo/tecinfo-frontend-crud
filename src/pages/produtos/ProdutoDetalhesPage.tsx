import { useParams, useNavigate } from 'react-router';
import {
  useGetProdutoByIdQuery,
  useAtualizarProdutoMutation,
} from '../../services/api';
import { ProductForm } from '../../components/products/ProductForm';
import { RoutesNames } from '../../globals';
import { getErrorMessage } from '../../utils/errorHandler';
import type { CriarProdutoDTO } from '../../types/produto.types';

export function ProdutoDetalhesPage() {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    data: produto,
    isLoading: isFetchingProduct,
    error: fetchError,
  } = useGetProdutoByIdQuery(id, { skip: !id });

  const [
    atualizarProduto,
    { isLoading: isUpdating, isSuccess: isUpdateSuccess, error: updateError },
  ] = useAtualizarProdutoMutation();

  const handleUpdate = async (values: CriarProdutoDTO) => {
    if (!id) return;

    await atualizarProduto({
      id,
      dados: {
        ...values,
        codigoBarras: values.codigoBarras.trim(),
        nomeProduto: values.nomeProduto.trim(),
        marca: values.marca?.trim() || 'Geral',
        fornecedor: values.fornecedor?.trim() || 'Distribuidor Padrão',
        garantia: values.garantia?.trim() || undefined,
        validade: values.validade || undefined,
      },
    }).unwrap();
  };

  if (isFetchingProduct) {
    return (
      <div className="mr-page-container">
        <p className="mr-status-text">Carregando detalhes do produto #{id}...</p>
      </div>
    );
  }

  if (fetchError || !produto) {
    return (
      <div className="mr-page-container">
        <div className="mr-page-header-row">
          <h2 className="mr-page-title">PRODUTO NÃO ENCONTRADO</h2>
          <button
            type="button"
            onClick={() => navigate(RoutesNames.productsConsult)}
            className="mr-btn-outline"
          >
            ← Voltar para Consulta
          </button>
        </div>
        <div className="mr-alert-error">
          {getErrorMessage(fetchError, `Não foi possível encontrar o produto com o ID ${id}.`)}
        </div>
      </div>
    );
  }

  return (
    <ProductForm
      mode="edit"
      initialValues={produto}
      onSubmit={handleUpdate}
      isLoading={isUpdating}
      isSuccess={isUpdateSuccess}
      error={updateError}
      successMessage={`Produto "${produto.nomeProduto}" atualizado com sucesso!`}
      onCancel={() => navigate(RoutesNames.productsConsult)}
    />
  );
}
