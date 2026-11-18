import { useParams } from 'react-router';
import ProductsById from './productsById';
import { useGetProdutosQuery } from '../api';

function Products({ state }: { state?: unknown }) {
  const { id } = useParams();
  const { data: produtos, isLoading, error } = useGetProdutosQuery();

  if (id) {
    return <ProductsById id={id} state={state} />;
  }

  return (
    <section id="center" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>📦 Produtos (Dados brutos da API via RTK Query)</h2>
      <p style={{ color: '#888' }}>State de rota: {JSON.stringify(state)}</p>

      {isLoading && <p>Carregando produtos da API...</p>}

      {error && (
        <div style={{ textAlign: 'left', background: '#ffebee', color: '#c62828', padding: '10px', borderRadius: '6px' }}>
          <strong>Erro ao carregar produtos:</strong>
          <pre>{JSON.stringify(error, null, 2)}</pre>
        </div>
      )}

      {produtos && (
        <pre
          style={{
            textAlign: 'left',
            background: '#1a1a1a',
            color: '#4ade80',
            padding: '16px',
            borderRadius: '8px',
            overflowX: 'auto',
            fontSize: '13px',
          }}
        >
          {JSON.stringify(produtos, null, 2)}
        </pre>
      )}
    </section>
  );
}

export default Products;
