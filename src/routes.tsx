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
 *    - / -> Redireciona para /products/register
 *    - /products -> Redireciona para /products/register
 *    - /products/register -> CadastrarProdutoPage
 *    - /products/consult -> ConsultarProdutoPage
 *    - /products/:id -> ProdutoDetalhesPage (Edição/Detalhes via ProductForm)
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
      {
        index: true,
        element: <Navigate to={RoutesNames.productsRegister} replace />,
      },
      {
        path: RoutesNames.products,
        element: <Navigate to={RoutesNames.productsRegister} replace />,
      },
      {
        path: RoutesNames.productsRegister,
        element: <CadastrarProdutoPage />,
      },
      {
        path: RoutesNames.productsConsult,
        element: <ConsultarProdutoPage />,
      },
      {
        path: RoutesNames.productDetails,
        element: <ProdutoDetalhesPage />,
      },
    ],
  },

  // 3. Fallback / 404
  {
    path: '*',
    element: <Navigate to={RoutesNames.login} replace />,
  },
]);
