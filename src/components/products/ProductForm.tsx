import { useEffect } from 'react';
import { useForm } from '../../hooks/useForm';
import { getErrorMessage } from '../../utils/errorHandler';
import {
  useGetFamiliasQuery,
  useGetUnidadesQuery,
} from '../../services/api';
import type { CriarProdutoDTO } from '../../types/produto.types';

export const DEFAULT_PRODUTO_FORM_VALUES: CriarProdutoDTO = {
  codigoBarras: '',
  nomeProduto: '',
  marca: '',
  familia: 'Alvenaria',
  fornecedor: '',
  custo: 0,
  promocional: false,
  precoVenda: 0,
  descontoAvista: 0,
  precoPrazo: 0,
  taxaLucro: 50,
  estoqueMinimo: 5,
  estoqueAtual: 10,
  unidade: 'Unidade',
  validade: '',
  garantia: '',
};

export interface ProductFormProps {
  mode: 'create' | 'edit';
  initialValues?: Partial<CriarProdutoDTO>;
  onSubmit: (values: CriarProdutoDTO) => Promise<void> | void;
  isLoading?: boolean;
  isSuccess?: boolean;
  error?: unknown;
  successMessage?: string;
  codigoGerado?: string;
  onCancel?: () => void;
}

/**
 * Componente reutilizável de formulário de produto (SOLID - SRP & OCP).
 * Utilizado tanto na tela de Cadastro quanto na tela de Detalhes/Edição.
 *
 * - No modo 'create': exibe título "CADASTRO DE PRODUTO" e botão "SALVAR".
 * - No modo 'edit': exibe título com o código do produto e botão "EDITAR".
 */
export function ProductForm({
  mode,
  initialValues,
  onSubmit,
  isLoading = false,
  isSuccess = false,
  error,
  successMessage,
  codigoGerado,
  onCancel,
}: ProductFormProps) {
  const { data: familias = ['Alvenaria', 'Hidráulico', 'Elétrico', 'Pintura', 'Ferramentas', 'Acabamento', 'Geral'] } =
    useGetFamiliasQuery();
  const { data: unidades = ['Unidade', 'Saco', 'Quilo', 'Metro', 'Caixa', 'Litro', 'Cartela', 'Par'] } =
    useGetUnidadesQuery();

  const { values, handleChange, setFieldValue, resetForm } =
    useForm<CriarProdutoDTO>({
      ...DEFAULT_PRODUTO_FORM_VALUES,
      ...initialValues,
    });

  // Sincroniza os valores quando os dados do produto forem carregados via API
  useEffect(() => {
    if (initialValues) {
      // Formata validade para YYYY-MM-DD caso venha em formato ISO
      const validadeFormatada = initialValues.validade
        ? String(initialValues.validade).slice(0, 10)
        : '';

      resetForm({
        ...DEFAULT_PRODUTO_FORM_VALUES,
        ...initialValues,
        validade: validadeFormatada,
      });
    }
  }, [initialValues]);

  // Regra de Negócio: recalcular preço de venda automaticamente
  const handleCustoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const novoCusto = Number(e.target.value) || 0;
    const novoPreco = Number((novoCusto * (1 + (values.taxaLucro || 0) / 100)).toFixed(2));
    setFieldValue('custo', novoCusto);
    setFieldValue('precoVenda', novoPreco);
    setFieldValue('precoPrazo', novoPreco);
  };

  const handleTaxaLucroChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const novaTaxa = Number(e.target.value);
    setFieldValue('taxaLucro', novaTaxa);
    if (values.custo > 0) {
      const novoPreco = Number((values.custo * (1 + novaTaxa / 100)).toFixed(2));
      setFieldValue('precoVenda', novoPreco);
      setFieldValue('precoPrazo', novoPreco);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(values);

    // Se estiver no modo de criação, limpa o formulário após cadastrar
    if (mode === 'create') {
      resetForm();
    }
  };

  const isEditMode = mode === 'edit';
  const pageTitle = isEditMode
    ? `DETALHES / EDIÇÃO DO PRODUTO ${values.codigo ? `#${values.codigo}` : ''}`
    : 'CADASTRO DE PRODUTO';
  const buttonLabel = isLoading
    ? (isEditMode ? 'ATUALIZANDO...' : 'SALVANDO...')
    : (isEditMode ? 'EDITAR' : 'SALVAR');

  return (
    <div className="mr-page-container">
      <div className="mr-page-header-row">
        <h2 className="mr-page-title">{pageTitle}</h2>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="mr-btn-outline"
          >
            ← Voltar para Lista
          </button>
        )}
      </div>

      {/* Feedbacks de UI */}
      {isSuccess && (
        <div className="mr-alert-success">
          {successMessage || (
            isEditMode
              ? 'Produto atualizado com sucesso!'
              : `Produto cadastrado com sucesso! ${codigoGerado ? `(Código: ${codigoGerado})` : ''}`
          )}
        </div>
      )}

      {Boolean(error) && (
        <div className="mr-alert-error">
          {getErrorMessage(error, 'Ocorreu um erro ao processar os dados do produto.')}
        </div>
      )}

      <form onSubmit={handleFormSubmit} className="mr-product-form">
        {/* Linha 1: Código de Barras */}
        <div className="mr-field-row">
          <div className="mr-field-group short">
            <label htmlFor="codigoBarras">Código de Barras</label>
            <input
              id="codigoBarras"
              name="codigoBarras"
              type="text"
              value={values.codigoBarras}
              onChange={handleChange}
              placeholder="Ex: 7891000000851"
              required
            />
          </div>
        </div>

        {/* Linha 2: Nome do Produto */}
        <div className="mr-field-row">
          <div className="mr-field-group full">
            <label htmlFor="nomeProduto">Nome do produto</label>
            <input
              id="nomeProduto"
              name="nomeProduto"
              type="text"
              value={values.nomeProduto}
              onChange={handleChange}
              placeholder="Ex: Cimento CP II 50kg Votoran"
              required
            />
          </div>
        </div>

        {/* Linha 3: Marca, Família, Fornecedor */}
        <div className="mr-field-row three-cols">
          <div className="mr-field-group">
            <label htmlFor="marca">Marca</label>
            <input
              id="marca"
              name="marca"
              type="text"
              value={values.marca || ''}
              onChange={handleChange}
              placeholder="Ex: Votoran"
            />
          </div>

          <div className="mr-field-group">
            <label htmlFor="familia">Família</label>
            <select
              id="familia"
              name="familia"
              value={values.familia}
              onChange={handleChange}
            >
              {familias.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div className="mr-field-group">
            <label htmlFor="fornecedor">Fornecedor</label>
            <input
              id="fornecedor"
              name="fornecedor"
              type="text"
              value={values.fornecedor || ''}
              onChange={handleChange}
              placeholder="Ex: Distribuidora Regional"
            />
          </div>
        </div>

        {/* Linha 4: Custo e Promocional */}
        <div className="mr-field-row custo-promocional">
          <div className="mr-field-group short">
            <label htmlFor="custo">Custo R$</label>
            <input
              id="custo"
              name="custo"
              type="number"
              step="0.01"
              value={values.custo || ''}
              onChange={handleCustoChange}
              placeholder="0,00"
              required
            />
          </div>

          <div className="mr-field-checkbox">
            <label htmlFor="promocional">Promocional?</label>
            <input
              id="promocional"
              name="promocional"
              type="checkbox"
              checked={values.promocional}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Linha 5: Bloco de Preços e Taxa de Lucro */}
        <div className="mr-pricing-box">
          <div className="mr-field-group">
            <label htmlFor="precoVenda">Preço - Venda</label>
            <input
              id="precoVenda"
              name="precoVenda"
              type="number"
              step="0.01"
              value={values.precoVenda || ''}
              onChange={handleChange}
              placeholder="0,00"
              required
            />
          </div>

          <div className="mr-field-group">
            <label htmlFor="descontoAvista">Desconto - a vista</label>
            <input
              id="descontoAvista"
              name="descontoAvista"
              type="number"
              step="0.01"
              value={values.descontoAvista || ''}
              onChange={handleChange}
              placeholder="0,00"
            />
          </div>

          <div className="mr-field-group">
            <label htmlFor="precoPrazo">Preço - Prazo</label>
            <input
              id="precoPrazo"
              name="precoPrazo"
              type="number"
              step="0.01"
              value={values.precoPrazo || ''}
              onChange={handleChange}
              placeholder="0,00"
            />
          </div>

          <div className="mr-field-slider">
            <div className="mr-slider-header">
              <label htmlFor="taxaLucro">Taxa de Lucro %</label>
              <span className="mr-slider-val">{values.taxaLucro}%</span>
            </div>
            <input
              id="taxaLucro"
              name="taxaLucro"
              type="range"
              min="0"
              max="100"
              value={values.taxaLucro || 0}
              onChange={handleTaxaLucroChange}
            />
            <div className="mr-slider-range">
              <span>0</span>
              <span>100</span>
            </div>
          </div>
        </div>

        {/* Linha 6: Mínimo Estoque, Estoque Atual e Unidade */}
        <div className="mr-field-row three-cols">
          <div className="mr-field-group">
            <label htmlFor="estoqueMinimo">Mínimo Estoque</label>
            <input
              id="estoqueMinimo"
              name="estoqueMinimo"
              type="number"
              value={values.estoqueMinimo || ''}
              onChange={handleChange}
              placeholder="5"
            />
          </div>

          <div className="mr-field-group">
            <label htmlFor="estoqueAtual">Estoque Atual</label>
            <input
              id="estoqueAtual"
              name="estoqueAtual"
              type="number"
              value={values.estoqueAtual || ''}
              onChange={handleChange}
              placeholder="10"
            />
          </div>

          <div className="mr-field-group">
            <label htmlFor="unidade">Unidade</label>
            <select
              id="unidade"
              name="unidade"
              value={values.unidade}
              onChange={handleChange}
            >
              {unidades.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Linha 7: Validade e Garantia */}
        <div className="mr-field-row two-cols">
          <div className="mr-field-group">
            <label htmlFor="validade">Validade</label>
            <input
              id="validade"
              name="validade"
              type="date"
              value={values.validade || ''}
              onChange={handleChange}
            />
          </div>

          <div className="mr-field-group">
            <label htmlFor="garantia">Garantia</label>
            <input
              id="garantia"
              name="garantia"
              type="text"
              value={values.garantia || ''}
              onChange={handleChange}
              placeholder="Ex: 3 meses, 1 ano..."
            />
          </div>
        </div>

        {/* Botão de Ação: SALVAR ou EDITAR */}
        <div className="mr-form-actions">
          <button
            type="submit"
            disabled={isLoading}
            className={`mr-btn-salvar ${isEditMode ? 'edit' : ''}`}
          >
            {buttonLabel}
          </button>
        </div>
      </form>
    </div>
  );
}
