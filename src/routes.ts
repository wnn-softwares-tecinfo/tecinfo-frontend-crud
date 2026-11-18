import { createBrowserRouter } from "react-router";
import App from "./App";
import { RoutesNames } from "./globals";
import ProductsPage from "./pages/products";
import Products from "./components/products";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: RoutesNames.productsRegister,
    Component: ProductsPage,
    children: [
      {
        path: ":id",
        Component: Products,
      },
    ],
  }, 
]);