import { createBrowserRouter, Navigate } from 'react-router';
import { MainLayout } from './components/layout/MainLayout';
import { LoginPage } from './pages/login/LoginPage';
import { CadastrarProdutoPage } from './pages/produtos/CadastrarProdutoPage';
import { ConsultarProdutoPage } from './pages/produtos/ConsultarProdutoPage';
import { ProdutoDetalhesPage } from './pages/produtos/ProdutoDetalhesPage';
import { RoutesNames } from './globals';

/**
 * Definição centralizada de rotas da aplicação (100% em inglês).
 *
 * Estrutura:
 * 1. Rota Pública (/login) -> LoginPage isolada sem sidebar.
 * 2. Rotas Protegidas (/) -> MainLayout (Header + Sidebar) que renderiza os filhos via <Outlet />:
 *    - / -> Redireciona para /products (Listagem / Consulta)
 *    - /products -> ConsultarProdutoPage (Página unificada de Consulta e Listagem)
 *    - /products/register -> CadastrarProdutoPage (Cadastro de Produto)
 *    - /products/:id -> ProdutoDetalhesPage (Edição/Detalhes via ProductForm)
 *    - /products/consult -> Redireciona para /products (Retrocompatibilidade)
 * 3. Fallback (*) -> Redireciona para /login
 */
export const router = createBrowserRouter([
  // 1. Rota Pública
  {
    path: RoutesNames.login,
    element: <LoginPage />,
  },

  // 2. Layout Principal Pai (Header + Sidebar + Outlet)
  {
    path: RoutesNames.home,
    element: <MainLayout />,
    children: [
      // Raiz '/' direciona para a tela principal de produtos
      {
        index: true,
        element: <Navigate to={RoutesNames.products} replace />,
      },
      // Página principal de produtos: Consulta e Listagem unificada em '/products'
      {
        path: RoutesNames.products,
        element: <ConsultarProdutoPage />,
      },
      // Cadastro de novo produto: '/products/register'
      {
        path: RoutesNames.productsRegister,
        element: <CadastrarProdutoPage />,
      },
      // Detalhes / Edição: '/products/:id'
      {
        path: RoutesNames.productDetails,
        element: <ProdutoDetalhesPage />,
      },
      // Redirecionamento de compatibilidade: '/products/consult' -> '/products'
      {
        path: 'products/consult',
        element: <Navigate to={RoutesNames.products} replace />,
      },
    ],
  },

  // 3. Fallback / 404
  {
    path: '*',
    element: <Navigate to={RoutesNames.login} replace />,
  },
]);
