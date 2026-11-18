import { useParams } from 'react-router'
import ProductsById from './productsById'

function Products({ state }: { state: any }) {
  const { id } = useParams()
  console.log(state)

  if (id) {
    return ProductsById({ id: Number(id), state })
  }

  return (
    <>
      <section id="center">
        <p>Produtos {state}</p>
      </section>
    </>
  )
}

export default Products