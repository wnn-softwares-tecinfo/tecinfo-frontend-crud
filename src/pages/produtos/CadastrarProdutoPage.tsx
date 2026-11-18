import { useCriarProdutoMutation } from '../../services/api';
import { ProductForm } from '../../components/products/ProductForm';
import type { CriarProdutoDTO } from '../../types/produto.types';

export function CadastrarProdutoPage() {
  const [criarProduto, { isLoading, isSuccess, error, data: produtoCriado }] =
    useCriarProdutoMutation();

  const handleCreate = async (values: CriarProdutoDTO) => {
    await criarProduto({
      ...values,
      codigoBarras: values.codigoBarras.trim(),
      nomeProduto: values.nomeProduto.trim(),
      marca: values.marca?.trim() || 'Geral',
      fornecedor: values.fornecedor?.trim() || 'Distribuidor Padrão',
      garantia: values.garantia?.trim() || undefined,
      validade: values.validade || undefined,
    }).unwrap();
  };

  return (
    <ProductForm
      mode="create"
      onSubmit={handleCreate}
      isLoading={isLoading}
      isSuccess={isSuccess}
      error={error}
      codigoGerado={produtoCriado?.codigo}
    />
  );
}
