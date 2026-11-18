
export const RoutesNames = {
  // Rotas Globais
  home: '/',
  login: '/login',

  // Módulo Products
  products: '/products',
  productsRegister: '/products/register',
  productsConsult: '/products/consult',
  productDetails: '/products/:id',
} as const;

export const getProductDetailsRoute = (id: string | number) => `/products/${id}`;


export const getProductByIdRoute = getProductDetailsRoute;
