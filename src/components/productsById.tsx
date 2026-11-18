import { useState } from "react"

function ProductsById({ id, state }: { id: number, state: number }) {
  const [product, setProduct] = useState('ProdutoById')

  const handleProduct = () => {
    alert('Clicou no productById')
    setProduct('TecInfo2026')
  }

  return (
    <>
      <p style={{
        color: 'AccentColor',
        marginBottom: 30,
        marginTop: 50,
      }}>{product} {state}{id}</p>

      <button onClick={handleProduct}>
        Click
      </button>
    </>
  )
}

export default ProductsById