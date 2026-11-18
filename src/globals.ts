/**
 * Centralização de rotas da aplicação (100% em inglês).
 * Garante consistência, tipagem estática e elimina erros de digitação.
 */
export const RoutesNames = {
  // Rotas Globais
  home: '/',
  login: '/login',

  // Módulo Products
  products: '/products', // Página principal de produtos (Consulta / Listagem)
  productsRegister: '/products/register', // Cadastro de novo produto
  productDetails: '/products/:id', // Detalhes e edição por ID
} as const;

/**
 * Helper tipado para gerar a URL dinâmica de detalhes do produto.
 */
export const getProductDetailsRoute = (id: string | number) => `/products/${id}`;

// Alias de retrocompatibilidade para conveniência
export const getProductByIdRoute = getProductDetailsRoute;
