interface ProductFiltersProps {
  busca: string;
  onBuscaChange: (novaBusca: string) => void;
  familia: string;
  onFamiliaChange: (novaFamilia: string) => void;
  familias: string[];
  mostrarJson: boolean;
  onToggleJson: () => void;
}

/**
 * Componente de filtros para a listagem de produtos (SOLID - SRP).
 * Isola a barra de pesquisa, seleção de famílias e visualizador didático.
 */
export function ProductFilters({
  busca,
  onBuscaChange,
  familia,
  onFamiliaChange,
  familias,
  mostrarJson,
  onToggleJson,
}: ProductFiltersProps) {
  return (
    <div className="mr-filter-bar">
      <div className="mr-search-input-wrapper">
        <input
          type="text"
          value={busca}
          onChange={(e) => onBuscaChange(e.target.value)}
          placeholder="🔍 Buscar por nome, código (ex: 00085) ou código de barras..."
        />
      </div>

      <select
        value={familia}
        onChange={(e) => onFamiliaChange(e.target.value)}
        className="mr-filter-select"
      >
        <option value="">Todas as Famílias</option>
        {familias.map((f) => (
          <option key={f} value={f}>
            {f}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={onToggleJson}
        className="mr-btn-outline"
      >
        {mostrarJson ? 'Ocultar JSON' : 'Ver JSON (RTK Query)'}
      </button>
    </div>
  );
}
