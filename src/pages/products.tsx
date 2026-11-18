import { useLocation } from "react-router"
import Products from "../components/products"

function ProductsPage() {
  const location = useLocation()

  return <Products state={location.state} />
}

export default ProductsPage