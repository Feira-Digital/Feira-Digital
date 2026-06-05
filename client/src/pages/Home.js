import React, { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { productService } from "../api_service"

function Home({ user }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await productService.getAllProducts()
      setProducts(response.data.slice(0, 6)) // Mostrar apenas 6 produtos
      setError(null)
    } catch (err) {
      console.error("Erro ao buscar produtos:", err)
      setError("Erro ao carregar produtos")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-container">
      <div className="container">
        {/* Hero Section */}
        <section style={{ textAlign: "center", marginBottom: "60px" }}>
          <h1
            style={{ fontSize: "48px", marginBottom: "20px", color: "#2ecc71" }}
          >
            🌱 Bem-vindo à Feira Digital
          </h1>
          <p
            style={{ fontSize: "18px", color: "#7f8c8d", marginBottom: "30px" }}
          >
            Conectando feirantes e consumidores. Produtos frescos direto da
            terra até sua casa.
          </p>

          <div
            style={{ display: "flex", gap: "20px", justifyContent: "center" }}
          >
            <Link to="/products" className="btn btn-primary">
              Explorar Produtos
            </Link>
            {!user && (
              <Link to="/register" className="btn btn-secondary">
                Quero Vender
              </Link>
            )}
          </div>
        </section>

        {/* Benefícios */}
        <section style={{ marginBottom: "60px" }}>
          <h2
            style={{
              textAlign: "center",
              marginBottom: "40px",
              fontSize: "32px",
            }}
          >
            Por que usar Feira Digital?
          </h2>

          <div className="grid grid-3">
            <div className="card">
              <div style={{ fontSize: "40px", marginBottom: "15px" }}>🚚</div>
              <h3>Entrega Rápida</h3>
              <p>
                Receba seus produtos em casa ou vá buscar na feira. Você
                escolhe!
              </p>
            </div>

            <div className="card">
              <div style={{ fontSize: "40px", marginBottom: "15px" }}>🥬</div>
              <h3>Produtos Frescos</h3>
              <p>
                Alimentos de qualidade direto dos pequenos produtores locais.
              </p>
            </div>

            <div className="card">
              <div style={{ fontSize: "40px", marginBottom: "15px" }}>💚</div>
              <h3>Apoie o Local</h3>
              <p>
                Ajude feirantes e pequenos produtores a crescer e reduzir
                desperdício.
              </p>
            </div>
          </div>
        </section>

        {/* Produtos em Destaque */}
        <section>
          <h2 style={{ marginBottom: "30px", fontSize: "32px" }}>
            Produtos em Destaque
          </h2>

          {loading && (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          )}

          {error && <div className="alert alert-error">{error}</div>}

          {products.length > 0 ? (
            <div className="grid grid-3">
              {products.map((product) => (
                <div key={product.id} className="card">
                  {product.image_url && (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      style={{
                        width: "100%",
                        height: "200px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        marginBottom: "15px",
                      }}
                    />
                  )}
                  <h3>{product.name}</h3>
                  <p
                    style={{
                      color: "#7f8c8d",
                      fontSize: "14px",
                      marginBottom: "10px",
                    }}
                  >
                    {product.description}
                  </p>

                  <div style={{ marginBottom: "15px" }}>
                    <p
                      style={{
                        fontSize: "24px",
                        fontWeight: "bold",
                        color: "#2ecc71",
                      }}
                    >
                      R$ {product.price.toFixed(2)}
                    </p>
                    <p style={{ fontSize: "12px", color: "#95a5a6" }}>
                      Vendedor: {product.seller_name}
                    </p>
                  </div>

                  <Link
                    to={`/products/${product.id}`}
                    className="btn btn-primary"
                    style={{ display: "block", textAlign: "center" }}
                  >
                    Ver Detalhes
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            !loading && (
              <p style={{ textAlign: "center", color: "#95a5a6" }}>
                Nenhum produto disponível no momento
              </p>
            )
          )}

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link to="/products" className="btn btn-outline">
              Ver Todos os Produtos
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Home
