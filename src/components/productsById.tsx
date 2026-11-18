import { useGetProdutoByIdQuery } from '../api';

interface ProductsByIdProps {
  id: string | number;
  state?: unknown;
}

function ProductsById({ id, state }: ProductsByIdProps) {
  const { data: produto, isLoading, error } = useGetProdutoByIdQuery(id);

  return (
    <section id="center" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>🔍 Detalhes do Produto ID #{id} (RTK Query API)</h2>
      <p style={{ color: '#888' }}>State: {JSON.stringify(state)}</p>

      {isLoading && <p>Buscando detalhes do produto #{id}...</p>}

      {error && (
        <div style={{ textAlign: 'left', background: '#ffebee', color: '#c62828', padding: '10px', borderRadius: '6px' }}>
          <strong>Erro ao buscar produto:</strong>
          <pre>{JSON.stringify(error, null, 2)}</pre>
        </div>
      )}

      {produto && (
        <pre
          style={{
            textAlign: 'left',
            background: '#1a1a1a',
            color: '#38bdf8',
            padding: '16px',
            borderRadius: '8px',
            overflowX: 'auto',
            fontSize: '13px',
          }}
        >
          {JSON.stringify(produto, null, 2)}
        </pre>
      )}
    </section>
  );
}

export default ProductsById;
