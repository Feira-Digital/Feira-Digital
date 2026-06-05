import React, { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { productService } from "../api_service"

export default function MyProducts({ user }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchProducts()
  }, [user])

  const fetchProducts = async () => {
    try {
      const response = await productService.getUserProducts()
      setProducts(response.data)
      setError("")
    } catch (error) {
      console.error("Erro ao buscar produtos:", error)
      setError("Erro ao carregar produtos")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm("Tem certeza que deseja deletar este produto?")) {
      try {
        await productService.deleteProduct(id)
        setProducts(products.filter((p) => p.id !== id))
        alert("Produto deletado com sucesso!")
      } catch (error) {
        console.error("Erro:", error)
        alert("Erro ao deletar produto")
      }
    }
  }

  if (loading)
    return (
      <div className="page-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Carregando...</p>
        </div>
      </div>
    )

  return (
    <div className="page-container">
      <div className="container">
        <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>Meus Produtos</h1>
          <Link to="/sell" className="btn btn-primary">
            ➕ Vender Novo Produto
          </Link>
        </div>

        {error && (
          <div style={{
            backgroundColor: '#fee',
            color: '#c33',
            padding: '15px',
            borderRadius: '8px',
            marginBottom: '20px',
            border: '1px solid #fbb'
          }}>
            {error}
          </div>
        )}

        {products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ fontSize: '18px', color: '#7f8c8d', marginBottom: '20px' }}>
              Você ainda não tem produtos. <Link to="/sell" style={{ color: '#2ecc71', fontWeight: 'bold' }}>Comece a vender!</Link>
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {products.map((product) => (
              <div key={product.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                {product.image_url && (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    style={{
                      width: '100%',
                      height: '200px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      marginBottom: '15px'
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                )}

                <h3>{product.name}</h3>

                {product.category && (
                  <p style={{
                    fontSize: '12px',
                    color: '#fff',
                    backgroundColor: '#2ecc71',
                    display: 'inline-block',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    marginBottom: '10px',
                    width: 'fit-content'
                  }}>
                    {product.category}
                  </p>
                )}

                <p style={{ color: '#7f8c8d', fontSize: '14px', minHeight: '40px', flex: 1 }}>
                  {product.description}
                </p>

                <div style={{ marginBottom: '15px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
                  <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2ecc71', marginBottom: '5px' }}>
                    R$ {parseFloat(product.price).toFixed(2)}
                  </p>
                  <p style={{ fontSize: '13px', color: '#95a5a6' }}>
                    <strong>Quantidade:</strong> {product.quantity} unidades
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
                  <Link
                    to={`/products/${product.id}`}
                    className="btn btn-primary"
                    style={{ flex: 1, textAlign: 'center', textDecoration: 'none' }}
                  >
                    Ver Detalhes
                  </Link>
                  <button
                    onClick={() => handleDelete(product.id)}
                    style={{
                      flex: 1,
                      backgroundColor: '#e74c3c',
                      color: '#fff',
                      border: 'none',
                      padding: '10px',
                      borderRadius: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    Deletar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
